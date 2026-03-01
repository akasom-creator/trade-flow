import { Test, TestingModule } from '@nestjs/testing';
import { ImportRulesController } from './import-rules.controller';

describe('ImportRulesController', () => {
  let controller: ImportRulesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ImportRulesController],
    }).compile();

    controller = module.get<ImportRulesController>(ImportRulesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
