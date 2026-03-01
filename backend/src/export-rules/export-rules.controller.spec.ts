import { Test, TestingModule } from '@nestjs/testing';
import { ExportRulesController } from './export-rules.controller';

describe('ExportRulesController', () => {
  let controller: ExportRulesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExportRulesController],
    }).compile();

    controller = module.get<ExportRulesController>(ExportRulesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
