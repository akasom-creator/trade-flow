import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ReadinessService } from './readiness.service';
import { SubmitReadinessCheckDto } from './dto/readiness.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';

@Controller('readiness')
@UseGuards(JwtAuthGuard)
export class ReadinessController {
    constructor(private readonly readinessService: ReadinessService) { }

    @Get('questions')
    async getQuestions() {
        return this.readinessService.getQuestions();
    }

    @Post('check')
    async submitCheck(
        @GetUser('id') userId: string,
        @Body() dto: SubmitReadinessCheckDto,
    ) {
        return this.readinessService.calculateReadiness(userId, dto);
    }

    @Get('history')
    async getHistory(@GetUser('id') userId: string) {
        return this.readinessService.getResults(userId);
    }
}
