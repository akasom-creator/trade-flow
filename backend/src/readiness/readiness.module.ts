import { Module } from '@nestjs/common';
import { ReadinessService } from './readiness.service';
import { ReadinessController } from './readiness.controller';
import { PrismaModule } from '../prisma/prisma.module';

import { AIAdvisorModule } from '../ai-advisor/ai-advisor.module';

@Module({
  imports: [PrismaModule, AIAdvisorModule],
  providers: [ReadinessService],
  controllers: [ReadinessController],
  exports: [ReadinessService],
})
export class ReadinessModule { }
