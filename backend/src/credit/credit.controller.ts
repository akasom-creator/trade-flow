import { Controller, Post, Get, Body, UseGuards, Param, Patch } from '@nestjs/common';
import { CreditService } from './credit.service';
import { SubmitKycDto, CreateEscrowDto, UpdateCreditLimitDto } from './dto/credit.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';
import { GetUser } from '../common/decorators/get-user.decorator';

@Controller('credit')
@UseGuards(JwtAuthGuard)
export class CreditController {
    constructor(private readonly creditService: CreditService) { }

    @Post('kyc')
    async submitKyc(@GetUser('id') userId: string, @Body() dto: SubmitKycDto) {
        return this.creditService.submitKyc(userId, dto);
    }

    @Get('kyc/status')
    async getKycStatus(@GetUser('id') userId: string) {
        return this.creditService.getKycStatus(userId);
    }

    @Post('escrow')
    async createEscrow(@GetUser('id') userId: string, @Body() dto: CreateEscrowDto) {
        return this.creditService.createEscrow(userId, dto);
    }

    @Patch('escrow/:id/release')
    async releaseEscrow(@GetUser('id') userId: string, @Param('id') id: string) {
        return this.creditService.releaseEscrow(userId, id);
    }

    // Admin Routes
    @Patch('admin/kyc/:userId/approve')
    @UseGuards(AdminGuard)
    async approveKyc(@Param('userId') userId: string, @GetUser('id') adminId: string) {
        return this.creditService.approveKyc(userId, adminId);
    }

    @Patch('admin/credit-limit')
    @UseGuards(AdminGuard)
    async updateLimit(@Body() dto: UpdateCreditLimitDto) {
        return this.creditService.updateCreditLimit(dto);
    }
}
