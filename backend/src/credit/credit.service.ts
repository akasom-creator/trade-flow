import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitKycDto, CreateEscrowDto, UpdateCreditLimitDto } from './dto/credit.dto';
import { TransactionType, TransactionStatus, KYCStatus } from '@prisma/client';

@Injectable()
export class CreditService {
    constructor(private prisma: PrismaService) { }

    // ============== KYC MANAGEMENT ==============
    async submitKyc(userId: string, dto: SubmitKycDto) {
        return this.prisma.user.update({
            where: { id: userId },
            data: {
                bvn: dto.bvn, // In production, encrypt this
                cacNumber: dto.cacNumber,
                kycDocuments: JSON.stringify(dto.documents),
                kycStatus: KYCStatus.PENDING,
            },
        });
    }

    async getKycStatus(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { kycStatus: true, kycVerifiedAt: true },
        });
        return user;
    }

    // ============== ESCROW TRANSACTIONS ==============
    async createEscrow(userId: string, dto: CreateEscrowDto) {
        // Check if user has enough available credit or balance (simplified)
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (user!.availableCredit.toNumber() < dto.amount) {
            throw new BadRequestException('Insufficient credit limit to open escrow');
        }

        // Deduct from available credit
        await this.prisma.user.update({
            where: { id: userId },
            data: { availableCredit: { decrement: dto.amount } },
        });

        // Create transaction record
        return this.prisma.creditTransaction.create({
            data: {
                userId,
                projectId: dto.projectId,
                counterpartyId: dto.counterpartyId,
                amountNGN: dto.amount,
                type: TransactionType.ESCROW_HOLD,
                status: TransactionStatus.HELD,
                description: dto.description,
                releaseConditions: dto.releaseConditions,
            },
        });
    }

    async releaseEscrow(userId: string, transactionId: string) {
        const trx = await this.prisma.creditTransaction.findUnique({
            where: { id: transactionId },
        });

        if (!trx || trx.userId !== userId) {
            throw new ForbiddenException('You cannot release this escrow');
        }

        if (trx.status !== TransactionStatus.HELD) {
            throw new BadRequestException('Escrow is not in HELD status');
        }

        // Update transaction
        await this.prisma.creditTransaction.update({
            where: { id: transactionId },
            data: {
                status: TransactionStatus.RELEASED,
                completedAt: new Date(),
            },
        });

        // Update reputation score for both parties
        await this.updateReputation(trx.userId, 'payment', 10);
        if (trx.counterpartyId) {
            await this.updateReputation(trx.counterpartyId, 'delivery', 10);
        }

        return { message: 'Escrow released successfully' };
    }

    // ============== REPUTATION SCORING ==============
    private async updateReputation(userId: string, type: 'payment' | 'delivery' | 'response', points: number) {
        const reputation = await this.prisma.reputationScore.findUnique({ where: { userId } });
        if (!reputation) return;

        let updateData: any = {};
        if (type === 'payment') updateData.paymentScore = Math.min(100, reputation.paymentScore.toNumber() + points);
        if (type === 'delivery') updateData.deliveryScore = Math.min(100, reputation.deliveryScore.toNumber() + points);

        // Recalculate overall
        updateData.overallScore = (
            (updateData.paymentScore || reputation.paymentScore.toNumber()) +
            (updateData.deliveryScore || reputation.deliveryScore.toNumber()) +
            reputation.responseScore.toNumber()
        ) / 3;

        await this.prisma.reputationScore.update({
            where: { userId },
            data: updateData,
        });
    }

    // ============== ADMIN: CREDIT LIMITS ==============
    async updateCreditLimit(dto: UpdateCreditLimitDto) {
        return this.prisma.user.update({
            where: { id: dto.userId },
            data: {
                creditLimit: dto.newLimit,
                availableCredit: dto.newLimit, // Reset available to new limit
            },
        });
    }

    async approveKyc(userId: string, adminId: string) {
        return this.prisma.user.update({
            where: { id: userId },
            data: {
                kycStatus: KYCStatus.VERIFIED,
                kycVerifiedAt: new Date(),
                // Assign a starting credit limit of 100k NGN upon verification
                creditLimit: 100000,
                availableCredit: 100000,
            },
        });
    }
}
