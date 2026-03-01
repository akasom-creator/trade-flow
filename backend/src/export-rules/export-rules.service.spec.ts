import { Test, TestingModule } from '@nestjs/testing';
import { ExportRulesService } from './export-rules.service';

describe('ExportRulesService', () => {
  let service: ExportRulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExportRulesService],
    }).compile();

    service = module.get<ExportRulesService>(ExportRulesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
