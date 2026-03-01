import { Controller, Get, Post, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';
import { KYCStatus, UserTier } from '@prisma/client';

@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
    constructor(
        private readonly adminService: AdminService,
        private readonly prisma: PrismaService
    ) { }

    @Get('stats')
    async getStats() {
        return this.adminService.getDashboardStats();
    }

    @Get('users')
    async getUsers() {
        return this.adminService.getAllUsers();
    }

    @Patch('users/:id/status')
    async updateStatus(@Param('id') id: string, @Body('status') status: string) {
        return this.adminService.updateUserStatus(id, status as any);
    }

    @Get('audit-logs')
    async getLogs() {
        return this.adminService.getAuditLogs();
    }

    // KYC Verification Endpoints
    @Get('kyc/pending')
    async getPendingKYC() {
        return this.prisma.user.findMany({
            where: { kycStatus: KYCStatus.PENDING },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                nin: true,
                kycDocuments: true,
                updatedAt: true,
            } as any,
            orderBy: { updatedAt: 'asc' },
        });
    }

    @Post('kyc/verify/:id')
    async verifyKYC(
        @Param('id') id: string,
        @Body() data: { status: 'VERIFIED' | 'REJECTED'; reason?: string; tier?: UserTier }
    ) {
        const updateData: any = {
            kycStatus: data.status === 'VERIFIED' ? KYCStatus.VERIFIED : KYCStatus.REJECTED,
            kycVerifiedAt: data.status === 'VERIFIED' ? new Date() : null,
        };

        if (data.status === 'VERIFIED' && data.tier) {
            updateData.tier = data.tier;
            if (data.tier === UserTier.BASIC) updateData.creditLimit = 500000;
            if (data.tier === UserTier.PREMIUM) updateData.creditLimit = 2000000;
            updateData.availableCredit = updateData.creditLimit;
        }

        return this.prisma.user.update({
            where: { id },
            data: updateData,
        });
    }
}
