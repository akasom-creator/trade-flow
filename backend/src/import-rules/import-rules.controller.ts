import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { ImportRulesService } from './import-rules.service';
import { PredictImportDto, CreateImportRuleDto } from './dto/import-rules.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';
import { TierGuard } from '../common/guards/tier.guard';
import { RequiresTier, Public } from '../common/decorators';
import { UserTier } from '@prisma/client';

@Controller('import-rules')
@UseGuards(JwtAuthGuard, TierGuard)
export class ImportRulesController {
    constructor(private readonly importRulesService: ImportRulesService) { }

    @Public()
    @Get('ports')
    async getPorts() {
        return this.importRulesService.getPorts();
    }

    @Post('predict')
    @RequiresTier(UserTier.PREMIUM)
    async predict(@Body() dto: PredictImportDto) {
        return this.importRulesService.predict(dto);
    }

    @Get('admin/all')
    @UseGuards(AdminGuard)
    async getAllRules() {
        return this.importRulesService.findAllRules();
    }

    @Post('admin/create')
    @UseGuards(AdminGuard)
    async createRule(@Body() dto: CreateImportRuleDto) {
        return this.importRulesService.createRule(dto);
    }
}
