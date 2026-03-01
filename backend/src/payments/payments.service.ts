import { Injectable, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { InitializePaymentDto, VerifyPaymentDto } from './dto/payments.dto';
import { PaymentStatus, PaymentType, UserTier } from '@prisma/client';
import axios from 'axios';
import * as crypto from 'crypto';

@Injectable()
export class PaymentsService {
    constructor(
        private prisma: PrismaService,
        private configService: ConfigService,
    ) { }

    // ============== INITIALIZE PAYMENT ==============
    async initializePayment(userId: string, dto: InitializePaymentDto) {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!user) throw new BadRequestException('User not found');

        const reference = `TRF-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        // Create pending payment record
        await this.prisma.payment.create({
            data: {
                userId,
                type: dto.type,
                provider: dto.provider,
                amountNGN: dto.amount,
                providerRef: reference,
                planId: dto.planId,
                status: PaymentStatus.PENDING,
            },
        });

        if (dto.provider === 'PAYSTACK') {
            return this.initializePaystack(user.email, dto.amount, reference);
        } else {
            return this.initializeFlutterwave(user, dto.amount, reference);
        }
    }

    private async initializePaystack(email: string, amount: number, reference: string) {
        const secretKey = this.configService.get<string>('PAYSTACK_SECRET_KEY');
        try {
            const response = await axios.post(
                'https://api.paystack.co/transaction/initialize',
                {
                    email,
                    amount: amount * 100, // Paystack expects kobo
                    reference,
                    callback_url: `${this.configService.get('CORS_ORIGIN')}/payment/verify`,
                },
                {
                    headers: {
                        Authorization: `Bearer ${secretKey}`,
                        'Content-Type': 'application/json',
                    },
                },
            );
            return response.data.data;
        } catch (error) {
            console.error('Paystack Init Error:', error.response?.data || error.message);
            throw new InternalServerErrorException('Failed to initialize Paystack payment');
        }
    }

    private async initializeFlutterwave(user: any, amount: number, reference: string) {
        const secretKey = this.configService.get<string>('FLUTTERWAVE_SECRET_KEY');
        try {
            const response = await axios.post(
                'https://api.flutterwave.com/v3/payments',
                {
                    tx_ref: reference,
                    amount,
                    currency: 'NGN',
                    redirect_url: `${this.configService.get('CORS_ORIGIN')}/payment/verify`,
                    customer: {
                        email: user.email,
                        name: `${user.firstName} ${user.lastName}`,
                    },
                    customizations: {
                        title: 'TradeFlow Nigeria',
                        description: 'Payment for TradeFlow Services',
                    },
                },
                {
                    headers: {
                        Authorization: `Bearer ${secretKey}`,
                    },
                },
            );
            return response.data.data;
        } catch (error) {
            console.error('Flutterwave Init Error:', error.response?.data || error.message);
            throw new InternalServerErrorException('Failed to initialize Flutterwave payment');
        }
    }

    // ============== VERIFY PAYMENT ==============
    async verifyPayment(dto: VerifyPaymentDto) {
        const { reference, provider } = dto;

        // Check if already processed
        const payment = await this.prisma.payment.findUnique({
            where: { providerRef: reference },
        });

        if (!payment) throw new BadRequestException('Payment record not found');
        if (payment.status === PaymentStatus.COMPLETED) return payment;

        let isSuccessful = false;
        let providerData = null;

        if (provider === 'PAYSTACK') {
            const secretKey = this.configService.get<string>('PAYSTACK_SECRET_KEY');
            const response = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`, {
                headers: { Authorization: `Bearer ${secretKey}` },
            });
            isSuccessful = response.data.data.status === 'success';
            providerData = response.data.data;
        } else {
            const secretKey = this.configService.get<string>('FLUTTERWAVE_SECRET_KEY');
            const response = await axios.get(`https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${reference}`, {
                headers: { Authorization: `Bearer ${secretKey}` },
            });
            isSuccessful = response.data.data.status === 'successful';
            providerData = response.data.data;
        }

        if (isSuccessful) {
            await this.handleSuccessfulPayment(payment.id, providerData);
        } else {
            await this.prisma.payment.update({
                where: { id: payment.id },
                data: { status: PaymentStatus.FAILED },
            });
        }

        return this.prisma.payment.findUnique({ where: { id: payment.id } });
    }

    // ============== HANDLE WEBHOOK ==============
    async handleWebhook(provider: string, payload: any, signature: string) {
        // ============== SIGNATURE VERIFICATION ==============
        if (provider === 'paystack') {
            const secret = this.configService.get<string>('PAYSTACK_SECRET_KEY');
            const hash = crypto
                .createHmac('sha512', secret)
                .update(JSON.stringify(payload))
                .digest('hex');

            if (hash !== signature) {
                console.warn('[AUTH] Paystack signature mismatch!');
                throw new BadRequestException('Invalid signature');
            }
        } else if (provider === 'flutterwave') {
            const secretHash = this.configService.get<string>('FLUTTERWAVE_SECRET_HASH'); // Set this in FW dashboard
            if (secretHash && signature !== secretHash) {
                console.warn('[AUTH] Flutterwave signature mismatch!');
                throw new BadRequestException('Invalid signature');
            }
        }

        console.log(`Received ${provider} verified webhook:`, payload);

        let reference = '';
        let success = false;

        if (provider === 'paystack') {
            reference = payload.data.reference;
            success = payload.event === 'charge.success';
        } else if (provider === 'flutterwave') {
            reference = payload.txRef || payload.data?.tx_ref;
            success = payload.status === 'successful' || payload.data?.status === 'successful';
        }

        if (success && reference) {
            const payment = await this.prisma.payment.findUnique({ where: { providerRef: reference } });
            if (payment && payment.status === PaymentStatus.PENDING) {
                await this.handleSuccessfulPayment(payment.id, payload);
            }
        }

        return { received: true };
    }

    // ============== HELPER: POST-PAYMENT LOGIC ==============
    private async handleSuccessfulPayment(paymentId: string, providerData: any) {
        const payment = await this.prisma.payment.update({
            where: { id: paymentId },
            data: {
                status: PaymentStatus.COMPLETED,
                paidAt: new Date(),
                providerData: JSON.stringify(providerData),
            },
        });

        // If it was a subscription, upgrade user tier
        if (payment.type === PaymentType.SUBSCRIPTION && payment.planId) {
            const plan = await this.prisma.subscriptionPlan.findUnique({ where: { id: payment.planId } });
            if (plan) {
                const expiresAt = new Date();
                expiresAt.setDate(expiresAt.getDate() + plan.durationDays);

                await this.prisma.user.update({
                    where: { id: payment.userId },
                    data: {
                        tier: plan.tier,
                        tierExpiresAt: expiresAt,
                    },
                });

                // Update payment record to show tier granted
                await this.prisma.payment.update({
                    where: { id: paymentId },
                    data: { tierGranted: plan.tier },
                });
            }
        }
    }
}
