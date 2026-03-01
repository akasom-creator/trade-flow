import { Test, TestingModule } from '@nestjs/testing';
import { Payments模块Controller } from './payments模块.controller';

describe('Payments模块Controller', () => {
  let controller: Payments模块Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Payments模块Controller],
    }).compile();

    controller = module.get<Payments模块Controller>(Payments模块Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
