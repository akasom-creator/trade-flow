import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PredictImportDto, CreateImportRuleDto } from './dto/import-rules.dto';

@Injectable()
export class ImportRulesService {
    constructor(private prisma: PrismaService) { }

    // ============== PREDICT IMPORT COST & DELAY ==============
    async predict(dto: PredictImportDto) {
        const { productId, originCountryId, portId, fobValue } = dto;

        // 1. Find matching import rule
        const rule = await this.prisma.importRule.findFirst({
            where: {
                productId,
                isActive: true,
                OR: [
                    { originCountryId, portId },
                    { originCountryId: null, portId },
                    { originCountryId, portId: null },
                    { originCountryId: null, portId: null },
                ],
            },
            include: {
                product: true,
                port: true,
                originCountry: true,
            },
        });

        if (!rule) {
            throw new NotFoundException('No import prediction data available for this product.');
        }

        // 2. Calculate Costs
        const dutyAmount = (fobValue * rule.dutyPercentage.toNumber()) / 100;
        const vatBase = fobValue + dutyAmount;
        const vatAmount = (vatBase * rule.vatPercentage.toNumber()) / 100;

        // Parse surcharges if any
        const surcharges = rule.surcharges ? JSON.parse(rule.surcharges) : [];
        let totalSurcharges = 0;
        for (const s of surcharges) {
            if (s.type === 'PERCENTAGE') {
                totalSurcharges += (fobValue * s.value) / 100;
            } else {
                totalSurcharges += s.value;
            }
        }

        const totalLandedCost = fobValue + dutyAmount + vatAmount + totalSurcharges;

        // 3. Timeline Prediction
        const avgDays = rule.avgClearingDays + (rule.port?.avgClearingDays || 0);

        return {
            product: rule.product.name,
            origin: rule.originCountry?.name || 'Any',
            destinationPort: rule.port?.name || 'Any',
            costBreakdown: {
                fobValue,
                duty: dutyAmount,
                vat: vatAmount,
                surcharges: totalSurcharges,
                totalLandedCost,
                currency: dto.currency || 'NGN',
            },
            timelinePrediction: {
                estimatedDays: avgDays,
                minDays: rule.minClearingDays,
                maxDays: rule.maxClearingDays,
            },
            riskAnalysis: {
                inspectionRisk: rule.inspectionRisk,
                portCongestion: rule.port?.riskLevel || 'MEDIUM',
                delayFactors: rule.delayFactors ? JSON.parse(rule.delayFactors) : [],
            },
            disclaimer: 'Calculations are estimates based on current regulations and historical data.',
        };
    }

    // ============== ADMIN: MANAGE RULES ==============
    async findAllRules() {
        return this.prisma.importRule.findMany({
            include: {
                product: { select: { name: true } },
                originCountry: { select: { name: true } },
                port: { select: { name: true } },
            },
        });
    }

    async createRule(dto: CreateImportRuleDto) {
        return this.prisma.importRule.create({
            data: {
                productId: dto.productId,
                originCountryId: dto.originCountryId,
                portId: dto.portId,
                dutyPercentage: dto.dutyPercentage,
                vatPercentage: dto.vatPercentage,
                surcharges: dto.surcharges,
                avgClearingDays: dto.avgClearingDays,
                delayFactors: dto.delayFactors,
            },
        });
    }

    // ============== LOOKUP DATA ==============
    async getPorts() {
        return this.prisma.nigerianPort.findMany({
            where: { isFlagged: false },
        });
    }
}
