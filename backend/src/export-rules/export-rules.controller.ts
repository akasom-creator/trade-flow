import { Controller, Post, Get, Body, UseGuards, Query } from '@nestjs/common';
import { ExportRulesService } from './export-rules.service';
import { GenerateGuideDto, CreateRuleDto } from './dto/export-rules.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';
import { TierGuard } from '../common/guards/tier.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { RequiresTier, Public } from '../common/decorators';
import { UserTier } from '@prisma/client';

@Controller('export-rules')
@UseGuards(JwtAuthGuard, TierGuard)
export class ExportRulesController {
    constructor(private readonly exportRulesService: ExportRulesService) { }

    @Public()
    @Get('products')
    async getProducts() {
        return this.exportRulesService.getProducts();
    }

    @Public()
    @Get('countries')
    async getCountries() {
        return this.exportRulesService.getCountries();
    }

    @Post('generate-guide')
    @RequiresTier(UserTier.BASIC, UserTier.PREMIUM)
    async generateGuide(
        @GetUser('id') userId: string,
        @Body() dto: GenerateGuideDto,
    ) {
        return this.exportRulesService.generateGuide(userId, dto);
    }

    @Get('admin/all')
    @UseGuards(AdminGuard)
    async getAllRules() {
        return this.exportRulesService.findAllRules();
    }

    @Post('admin/create')
    @UseGuards(AdminGuard)
    async createRule(
        @GetUser('id') adminId: string,
        @Body() dto: CreateRuleDto,
    ) {
        return this.exportRulesService.createRule(dto, adminId);
    }
}
