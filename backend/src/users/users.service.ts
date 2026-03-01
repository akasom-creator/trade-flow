import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserTier, UserStatus, KYCStatus } from '@prisma/client';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async submitKYC(userId: string, data: any) {
        return this.prisma.user.update({
            where: { id: userId },
            data: {
                nin: data.nin,
                kycStatus: KYCStatus.PENDING,
                kycDocuments: JSON.stringify({
                    idType: data.idType,
                    idNumber: data.idNumber,
                    passportNumber: data.passportNumber,
                    documents: data.documents // Contains refs to uploaded files
                }),
                updatedAt: new Date(),
            },
        });
    }

    async findOne(id: string) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                phone: true,
                businessName: true,
                businessType: true,
                role: true,
                tier: true,
                status: true,
                kycStatus: true,
                creditLimit: true,
                availableCredit: true,
                createdAt: true,
            },
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    async updateProfile(id: string, data: any) {
        return this.prisma.user.update({
            where: { id },
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                phone: data.phone,
                businessName: data.businessName,
                businessType: data.businessType,
            },
        });
    }

    async setTier(id: string, tier: UserTier, durationDays: number = 30) {
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + durationDays);

        return this.prisma.user.update({
            where: { id },
            data: {
                tier,
                tierExpiresAt: expiresAt,
            },
        });
    }

    async getRankings() {
        return this.prisma.reputationScore.findMany({
            take: 10,
            orderBy: { overallScore: 'desc' },
            include: {
                user: {
                    select: {
                        businessName: true,
                        firstName: true,
                    },
                },
            },
        });
    }

    async getStats(userId: string) {
        const [activeProjects, readinessResults, tasks, documents] = await Promise.all([
            this.prisma.exportProject.count({
                where: { userId, status: { notIn: ['COMPLETED', 'CANCELLED'] } },
            }),
            this.prisma.readinessResult.findFirst({
                where: { userId },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.projectTask.count({
                where: { project: { userId }, status: 'COMPLETED' },
            }),
            this.prisma.document.count({
                where: { userId, status: 'PENDING' },
            }),
        ]);

        return {
            activeProjects,
            readinessScore: readinessResults ? Number(readinessResults.percentage) : 0,
            completedTasks: tasks,
            pendingDocuments: documents,
        };
    }
}
