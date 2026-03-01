import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitReadinessCheckDto } from './dto/readiness.dto';
import { QuestionType } from '@prisma/client';
import { AIAdvisorService } from '../ai-advisor/ai-advisor.service';

@Injectable()
export class ReadinessService {
    constructor(
        private prisma: PrismaService,
        private aiAdvisor: AIAdvisorService,
    ) { }

    // ============== GET QUESTIONS ==============
    async getQuestions() {
        return this.prisma.readinessQuestion.findMany({
            where: { isActive: true },
            orderBy: { order: 'asc' },
        });
    }

    // ============== CALCULATE READINESS ==============
    async calculateReadiness(userId: string, dto: SubmitReadinessCheckDto) {
        const questions = await this.prisma.readinessQuestion.findMany({
            where: { isActive: true },
        });

        const scoreConfigs = await this.prisma.readinessScoreConfig.findFirst({
            where: { isActive: true },
        });

        const readyThreshold = scoreConfigs?.readyThreshold.toNumber() || 80;
        const almostReadyThreshold = scoreConfigs?.almostReadyThreshold.toNumber() || 50;

        let totalScore = 0;
        let maxPossibleScore = 0;
        const records: any[] = [];
        const categoryScores: Record<string, { score: number; max: number }> = {};

        for (const q of questions) {
            const userAnswer = dto.answers.find((a) => a.questionId === q.id);
            if (!userAnswer) continue;

            const weight = q.weight.toNumber();
            maxPossibleScore += weight * 10; // Assume max scale is 10 for normalization

            let normalizedScore = 0;

            // Handle different question types
            if (q.questionType === QuestionType.YES_NO) {
                normalizedScore = userAnswer.answer.toLowerCase() === 'yes' ? 10 : 0;
            } else if (q.questionType === QuestionType.SCALE) {
                normalizedScore = (Number(userAnswer.answer) / 5) * 10; // Scale 1-5 to 1-10
            } else if (q.questionType === QuestionType.MULTIPLE_CHOICE) {
                const options = JSON.parse(q.options || '[]');
                const index = options.findIndex((opt: any) =>
                    typeof opt === 'string' ? opt === userAnswer.answer : opt.value === userAnswer.answer
                );
                normalizedScore = index === 0 ? 10 : index === options.length - 1 ? 0 : 5;
            }

            const points = normalizedScore * weight;
            totalScore += points;

            // Track by category for recommendations
            if (!categoryScores[q.category]) {
                categoryScores[q.category] = { score: 0, max: 0 };
            }
            categoryScores[q.category].score += points;
            categoryScores[q.category].max += weight * 10;

            records.push({
                questionId: q.id,
                answer: userAnswer.answer,
                score: points,
            });
        }

        const percentage = (totalScore / maxPossibleScore) * 100;
        let status = 'Not Ready';
        if (percentage >= readyThreshold) status = 'Export Ready';
        else if (percentage >= almostReadyThreshold) status = 'Almost Ready';

        // Generate action items based on low category scores
        const actionItems: { category: string; message: string }[] = [];
        for (const [category, data] of Object.entries(categoryScores)) {
            const catPercentage = (data.score / data.max) * 100;
            if (catPercentage < 70) {
                actionItems.push({
                    category,
                    message: `Improve your ${category} standing. Seek assistance from verified ${category} experts in our marketplace.`,
                });
            }
        }

        // Save result
        const result = await this.prisma.readinessResult.create({
            data: {
                userId,
                productName: dto.productName,
                totalScore,
                maxScore: maxPossibleScore,
                percentage,
                status,
                actionItems: JSON.stringify(actionItems),
                answers: {
                    create: records,
                },
            },
        });

        // Generate AI coaching insights as well
        const aiInsights = await this.aiAdvisor.getReadinessInsights(result.id);

        return {
            id: result.id,
            productName: result.productName,
            percentage: percentage.toFixed(2),
            status,
            actionItems,
            aiInsights, // Include AI insights in response
            createdAt: result.createdAt,
        };
    }

    // ============== GET PAST RESULTS ==============
    async getResults(userId: string) {
        return this.prisma.readinessResult.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 5,
        });
    }
}
