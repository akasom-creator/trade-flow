import { Module } from '@nestjs/common';
import { AIAdvisorService } from './ai-advisor.service';
import { AIAdvisorController } from './ai-advisor.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [AIAdvisorController],
    providers: [AIAdvisorService],
    exports: [AIAdvisorService],
})
export class AIAdvisorModule { }
