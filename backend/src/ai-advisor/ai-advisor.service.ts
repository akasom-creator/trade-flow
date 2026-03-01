import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AIAdvisorService {
    private genAI: GoogleGenerativeAI;
    private model: any;

    constructor(
        private configService: ConfigService,
        private prisma: PrismaService,
    ) {
        const apiKey = this.configService.get<string>('GOOGLE_AI_KEY');
        if (apiKey) {
            this.genAI = new GoogleGenerativeAI(apiKey);
            this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        }
    }

    // ============== GENERATE READINESS INSIGHTS ==============
    async getReadinessInsights(resultId: string) {
        const result = await this.prisma.readinessResult.findUnique({
            where: { id: resultId },
            include: {
                user: { select: { firstName: true } },
                answers: { include: { question: true } },
            },
        });

        if (!result) throw new InternalServerErrorException('Readiness result not found');

        // If already generated, return cached
        if (result.aiInsights) return JSON.parse(result.aiInsights);

        if (!this.model) {
            return { message: "AI Advisor is currently in maintenance mode. Please try again later." };
        }

        const lowScoreQuestions = result.answers
            .filter((a) => a.score.toNumber() < 7) // Low score threshold
            .map((a) => `- ${a.question.question} (You answered: ${a.answer})`);

        const prompt = `
      You are the TradeFlow Nigeria AI Coach. An exporter named ${result.user.firstName} just completed a readiness assessment for ${result.productName}. 
      Their score is ${result.percentage.toFixed(1)}% (${result.status}).
      
      Areas of concern:
      ${lowScoreQuestions.join('\n')}
      
      Provide a personalized, encouraging, and highly professional 3-sentence coaching summary. 
      Focus on actionable advice specifically for the Nigerian trade context. 
      Format as JSON: { "message": "...", "priority_action": "..." }
    `;

        try {
            const gResult = await this.model.generateContent(prompt);
            const response = await gResult.response;
            const text = response.text();

            // Clean text if it contains markdown code blocks
            const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const insights = JSON.parse(jsonStr);

            // Cache the result
            await this.prisma.readinessResult.update({
                where: { id: resultId },
                data: { aiInsights: JSON.stringify(insights) },
            });

            return insights;
        } catch (error) {
            console.error('Gemini Error:', error);
            return {
                message: "Your results are good! Keep focusing on improving your documentation and logistics readiness.",
                priority_action: "Explore our marketplace for verified consultants."
            };
        }
    }

    // ============== GET MARKET CONTEXT ==============
    async getMarketContext(productName: string, destinationCountry: string) {
        if (!this.model) return null;

        const prompt = `
      Provide a brief (2-sentence) professional market intelligence tip for a Nigerian exporter sending ${productName} to ${destinationCountry}. 
      Focus on a current trend, a specific quality requirement, or a trade agreement benefit (like AfCFTA or ECOWAS).
    `;

        try {
            const gResult = await this.model.generateContent(prompt);
            const response = await gResult.response;
            return response.text().trim();
        } catch (error) {
            return null;
        }
    }

    // ============== GENERAL TRADE ASSISTANT (IMPORT & EXPORT) ==============
    async getTradeAssistantResponse(query: string, context?: any) {
        if (!this.model) return "AI Assistant is currently offline.";

        const systemPrompt = `
      You are the TradeFlow Nigeria Global Assistant, an expert in Nigerian and international trade.
      Your knowledge covers:
      1. Nigerian Export: NeXar, NXP, quality standards, AfCFTA, and logistics.
      2. Nigerian Import: Form M, PAAR, Customs Duties (Common External Tariff), VAT, SONCAP certificates, NAFDAC requirements for food/drugs.
      3. Global Trade: Incoterms, HS Codes, shipping methods, and trade finance.

      Provide professional, accurate, and concise advice. If the query is about specific costs, remind the user to use the Import Predictor or Export Guide tools.
      
      User Query: ${query}
    `;

        try {
            const gResult = await this.model.generateContent(systemPrompt);
            const response = await gResult.response;
            return response.text().trim();
        } catch (error) {
            return "I apologize, but I am unable to process your request at the moment. Please try asking about Nigerian customs requirements or export procedures.";
        }
    }
}
