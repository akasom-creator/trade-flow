import { Module } from '@nestjs/common';
import { ImportRulesService } from './import-rules.service';
import { ImportRulesController } from './import-rules.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [ImportRulesService],
  controllers: [ImportRulesController],
  exports: [ImportRulesService],
})
export class ImportRulesModule { }
