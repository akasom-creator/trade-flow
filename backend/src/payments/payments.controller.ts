import { Controller, Post, Body, Get, Query, UseGuards, Req, Headers, HttpStatus, HttpCode } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { InitializePaymentDto, VerifyPaymentDto } from './dto/payments.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { Public } from '../common/decorators';

@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @Post('initialize')
    @UseGuards(JwtAuthGuard)
    async initialize(@GetUser('id') userId: string, @Body() dto: InitializePaymentDto) {
        return this.paymentsService.initializePayment(userId, dto);
    }

    @Post('verify')
    @UseGuards(JwtAuthGuard)
    async verify(@Body() dto: VerifyPaymentDto) {
        return this.paymentsService.verifyPayment(dto);
    }

    @Public()
    @Post('webhook/paystack')
    @HttpCode(HttpStatus.OK)
    async paystackWebhook(
        @Body() payload: any,
        @Headers('x-paystack-signature') signature: string,
    ) {
        return this.paymentsService.handleWebhook('paystack', payload, signature);
    }

    @Public()
    @Post('webhook/flutterwave')
    @HttpCode(HttpStatus.OK)
    async flutterwaveWebhook(
        @Body() payload: any,
        @Headers('verif-hash') signature: string,
    ) {
        return this.paymentsService.handleWebhook('flutterwave', payload, signature);
    }

    @Get('plans')
    @Public()
    async getPlans() {
        // This would typically list available subscription plans from DB
        return [];
    }
}
