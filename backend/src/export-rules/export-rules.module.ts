import { Module } from '@nestjs/common';
import { ExportRulesService } from './export-rules.service';
import { ExportRulesController } from './export-rules.controller';
import { PrismaModule } from '../prisma/prisma.module';

import { AIAdvisorModule } from '../ai-advisor/ai-advisor.module';

@Module({
  imports: [PrismaModule, AIAdvisorModule],
  providers: [ExportRulesService],
  controllers: [ExportRulesController],
  exports: [ExportRulesService],
})
export class ExportRulesModule { }
