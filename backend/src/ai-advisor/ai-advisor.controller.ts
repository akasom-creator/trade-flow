import { Controller, Get, Param, UseGuards, Query } from '@nestjs/common';
import { AIAdvisorService } from './ai-advisor.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Public } from '../common/decorators';

@Controller('ai-advisor')
export class AIAdvisorController {
    constructor(private readonly aiAdvisorService: AIAdvisorService) { }

    @Get('readiness/:resultId')
    @UseGuards(JwtAuthGuard)
    async getReadinessInsights(@Param('resultId') resultId: string) {
        return this.aiAdvisorService.getReadinessInsights(resultId);
    }

    @Get('market-context')
    @Public() // Allow public exploration of market context
    async getMarketContext(
        @Query('product') productName: string,
        @Query('country') destinationCountry: string,
    ) {
        return this.aiAdvisorService.getMarketContext(productName, destinationCountry);
    }
}
