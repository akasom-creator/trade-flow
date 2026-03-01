import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma';
import { AuthModule } from './auth';
import { JwtAuthGuard } from './common/guards';
import { UsersModule } from './users/users.module';
import { ExportRulesModule } from './export-rules/export-rules.module';
import { ReadinessModule } from './readiness/readiness.module';
import { MarketplaceModule } from './marketplace/marketplace.module';
import { ProjectsModule } from './projects/projects.module';
import { ImportRulesModule } from './import-rules/import-rules.module';
import { CreditModule } from './credit/credit.module';
import { PaymentsModule } from './payments/payments.module';
import { AdminModule } from './admin/admin.module';
import { AIAdvisorModule } from './ai-advisor/ai-advisor.module';

@Module({
  imports: [
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Rate limiting - 100 requests per minute
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),

    // Database
    PrismaModule,

    // Authentication
    AuthModule,

    UsersModule,
    ExportRulesModule,
    ReadinessModule,
    MarketplaceModule,
    ProjectsModule,
    ImportRulesModule,
    CreditModule,
    PaymentsModule,
    AdminModule,
    AIAdvisorModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // Global JWT guard - all routes require auth by default
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule { }
