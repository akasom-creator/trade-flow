import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GenerateGuideDto, CreateRuleDto } from './dto/export-rules.dto';
import { ExportMethod } from '@prisma/client';
import { AIAdvisorService } from '../ai-advisor/ai-advisor.service';

@Injectable()
export class ExportRulesService {
    constructor(
        private prisma: PrismaService,
        private aiAdvisor: AIAdvisorService,
    ) { }

    // ============== GENERATE EXPORT GUIDE ==============
    async generateGuide(userId: string, dto: GenerateGuideDto) {
        const { productId, destinationId, exportMethod } = dto;

        // 1. Find the best matching rule
        // Priority: 1. Specific (Product + Destination + Method)
        //           2. Less Specific (Product + Destination)
        //           3. Least Specific (Product + Method)
        //           4. General (Product only)

        const rules = await this.prisma.exportRule.findMany({
            where: {
                productId,
                isActive: true,
                OR: [
                    { destinationId, exportMethod },
                    { destinationId, exportMethod: null },
                    { destinationId: null, exportMethod },
                    { destinationId: null, exportMethod: null },
                ],
            },
            include: {
                agencies: {
                    include: { agency: true },
                    orderBy: { stepOrder: 'asc' },
                },
                documents: {
                    include: { document: true },
                    orderBy: { stepOrder: 'asc' },
                },
                product: true,
                destination: true,
            },
        });

        if (rules.length === 0) {
            throw new NotFoundException('No export rules found for this product.');
        }

        // Sort rules by specificity
        const sortedRules = rules.sort((a, b) => {
            const aScore = (a.destinationId ? 2 : 0) + (a.exportMethod ? 1 : 0);
            const bScore = (b.destinationId ? 2 : 0) + (b.exportMethod ? 1 : 0);
            return bScore - aScore;
        });

        const bestRule = sortedRules[0];

        // 2. Format the response
        const guide = {
            product: bestRule.product.name,
            hsCode: bestRule.product.hsCode,
            destination: bestRule.destination?.name || 'All Destinations',
            method: exportMethod,
            costEstimate: {
                min: bestRule.minCostNGN,
                max: bestRule.maxCostNGN,
                currency: 'NGN',
            },
            timelineEstimate: {
                min: bestRule.minDays,
                max: bestRule.maxDays,
                unit: 'days',
            },
            agencies: bestRule.agencies.map((ea) => ({
                name: ea.agency.name,
                fullName: ea.agency.fullName,
                purpose: ea.purpose,
                website: ea.agency.website,
            })),
            documents: bestRule.documents.map((ed) => ({
                name: ed.document.name,
                issuingBody: ed.document.issuingBody,
                isMandatory: ed.isMandatory,
                avgCost: ed.document.avgCostNGN,
                avgDays: ed.document.avgDays,
                notes: ed.notes,
            })),
            warnings: bestRule.warnings ? JSON.parse(bestRule.warnings) : [],
            specialNotes: bestRule.specialNotes ? JSON.parse(bestRule.specialNotes) : [],
            aiMarketIntelligence: await this.aiAdvisor.getMarketContext(
                bestRule.product.name,
                bestRule.destination?.name || 'International'
            ),
            generatedAt: new Date(),
        };

        // 3. Save to user dashboard
        await this.prisma.savedExportGuide.create({
            data: {
                userId,
                productId,
                destinationId,
                exportMethod,
                quantity: dto.quantity?.toString(),
                quantityUnit: dto.quantityUnit,
                generatedGuide: JSON.stringify(guide),
            },
        });

        return guide;
    }

    // ============== ADMIN: MANAGE RULES ==============
    async findAllRules() {
        return this.prisma.exportRule.findMany({
            include: {
                product: { select: { name: true } },
                destination: { select: { name: true } },
            },
        });
    }

    async createRule(dto: CreateRuleDto, creatorId: string) {
        return this.prisma.exportRule.create({
            data: {
                ...dto,
                createdBy: creatorId,
            },
        });
    }

    // ============== LOOKUP DATA ==============
    async getProducts() {
        return this.prisma.product.findMany({
            where: { isFlagged: false },
            include: { category: true },
        });
    }

    async getCountries() {
        return this.prisma.country.findMany({
            where: { isFlagged: false },
            orderBy: { name: 'asc' },
        });
    }
}
