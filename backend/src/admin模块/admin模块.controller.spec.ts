import { Test, TestingModule } from '@nestjs/testing';
import { Admin模块Controller } from './admin模块.controller';

describe('Admin模块Controller', () => {
  let controller: Admin模块Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Admin模块Controller],
    }).compile();

    controller = module.get<Admin模块Controller>(Admin模块Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
