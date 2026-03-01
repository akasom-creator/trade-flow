import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterProviderDto, SearchProviderDto, ReviewProviderDto, CreateTradeListingDto, SearchTradeListingDto } from './dto/marketplace.dto';
import { ProviderStatus, UserRole, UserTier } from '@prisma/client';

@Injectable()
export class MarketplaceService {
    constructor(private prisma: PrismaService) { }

    // ============== PROVIDER ONBOARDING ==============
    async registerProvider(userId: string, dto: RegisterProviderDto) {
        // ... (unchanged)
        const existingProvider = await this.prisma.serviceProvider.findUnique({
            where: { userId },
        });

        if (existingProvider) {
            throw new ConflictException('You are already registered as a service provider');
        }

        await this.prisma.user.update({
            where: { id: userId },
            data: { role: UserRole.SERVICE_PROVIDER },
        });

        return this.prisma.serviceProvider.create({
            data: {
                userId,
                businessName: dto.businessName,
                category: dto.category,
                description: dto.description,
                services: dto.services ? JSON.stringify(dto.services) : null,
                address: dto.address,
                city: dto.city,
                state: dto.state,
                website: dto.website,
                yearsInBusiness: dto.yearsInBusiness,
                status: ProviderStatus.PENDING,
            },
        });
    }

    // ============== BROWSE MARKETPLACE ==============
    async searchProviders(filters: SearchProviderDto) {
        const { category, query, location, verifiedOnly } = filters;

        const where: any = {
            status: ProviderStatus.APPROVED,
        };

        if (category) where.category = category;
        if (verifiedOnly) where.isVerified = true;
        if (location) {
            where.OR = [
                { city: { contains: location, mode: 'insensitive' } },
                { state: { contains: location, mode: 'insensitive' } },
            ];
        }
        if (query) {
            where.OR = [
                ...(where.OR || []),
                { businessName: { contains: query, mode: 'insensitive' } },
                { description: { contains: query, mode: 'insensitive' } },
            ];
        }

        return this.prisma.serviceProvider.findMany({
            where,
            orderBy: [
                { isFeatured: 'desc' },
                { averageRating: 'desc' },
            ],
            include: {
                user: {
                    select: {
                        firstName: true,
                        lastName: true,
                    },
                },
            },
        });
    }

    async getProviderDetails(id: string) {
        const provider = await this.prisma.serviceProvider.findUnique({
            where: { id },
            include: {
                reviews: {
                    include: {
                        user: {
                            select: { firstName: true, lastName: true },
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });

        if (!provider) {
            throw new NotFoundException('Service provider not found');
        }

        return provider;
    }

    // ============== REVIEWS & RATINGS ==============
    async addReview(userId: string, providerId: string, dto: ReviewProviderDto) {
        const review = await this.prisma.review.create({
            data: {
                userId,
                providerId,
                rating: dto.rating,
                comment: dto.comment,
            },
        });

        const allReviews = await this.prisma.review.findMany({
            where: { providerId },
        });

        const averageRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

        await this.prisma.serviceProvider.update({
            where: { id: providerId },
            data: {
                averageRating,
                totalReviews: allReviews.length,
            },
        });

        return review;
    }

    // ============== TRADE LISTINGS (PREMIUM) ==============
    async createTradeListing(userId: string, dto: CreateTradeListingDto) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { tier: true },
        });

        if (user.tier !== UserTier.PREMIUM) {
            throw new ForbiddenException('Only Premium users can post trade listings');
        }

        return this.prisma.tradeListing.create({
            data: {
                userId,
                title: dto.title,
                description: dto.description,
                type: dto.type,
                category: dto.category,
                price: dto.price,
                currency: dto.currency || 'NGN',
                quantity: dto.quantity,
                location: dto.location,
            },
        });
    }

    async searchTradeListings(filters: SearchTradeListingDto) {
        const { type, category, query, location } = filters;

        const where: any = {
            status: 'ACTIVE',
        };

        if (type) where.type = type;
        if (category) where.category = category;
        if (location) {
            where.location = { contains: location, mode: 'insensitive' };
        }
        if (query) {
            where.OR = [
                { title: { contains: query, mode: 'insensitive' } },
                { description: { contains: query, mode: 'insensitive' } },
            ];
        }

        return this.prisma.tradeListing.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                user: {
                    select: {
                        firstName: true,
                        lastName: true,
                        businessName: true,
                    },
                },
            },
        });
    }

    async getTradeListingDetails(id: string) {
        const listing = await this.prisma.tradeListing.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        firstName: true,
                        lastName: true,
                        email: true,
                        phone: true,
                        businessName: true,
                    },
                },
            },
        });

        if (!listing) {
            throw new NotFoundException('Trade listing not found');
        }

        return listing;
    }

    // ============== ADMIN: VERIFICATION ==============
    async approveProvider(id: string, adminId: string) {
        return this.prisma.serviceProvider.update({
            where: { id },
            data: {
                status: ProviderStatus.APPROVED,
                isVerified: true,
                verifiedAt: new Date(),
                verifiedBy: adminId,
            },
        });
    }

    async rejectProvider(id: string, reason: string) {
        return this.prisma.serviceProvider.update({
            where: { id },
            data: {
                status: ProviderStatus.REJECTED,
                rejectionReason: reason,
            },
        });
    }
}
