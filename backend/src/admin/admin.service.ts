import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
    constructor(private prisma: PrismaService) { }

    async getDashboardStats() {
        const [userCount, projectCount, providerCount, revenue] = await Promise.all([
            this.prisma.user.count(),
            this.prisma.exportProject.count(),
            this.prisma.serviceProvider.count(),
            this.prisma.payment.aggregate({
                _sum: { amountNGN: true },
                where: { status: 'COMPLETED' },
            }),
        ]);

        return {
            totalUsers: userCount,
            totalProjects: projectCount,
            totalProviders: providerCount,
            totalRevenue: revenue._sum.amountNGN || 0,
        };
    }

    async getAllUsers() {
        return this.prisma.user.findMany({
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                tier: true,
                status: true,
                createdAt: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async updateUserStatus(userId: string, status: any) {
        return this.prisma.user.update({
            where: { id: userId },
            data: { status },
        });
    }

    async getAuditLogs() {
        return this.prisma.auditLog.findMany({
            take: 100,
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { email: true } } },
        });
    }
}
