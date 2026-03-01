import { Test, TestingModule } from '@nestjs/testing';
import { ImportRulesService } from './import-rules.service';

describe('ImportRulesService', () => {
  let service: ImportRulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ImportRulesService],
    }).compile();

    service = module.get<ImportRulesService>(ImportRulesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
