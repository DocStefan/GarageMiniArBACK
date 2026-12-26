import { Test, TestingModule } from '@nestjs/testing';
import { RolesManagerController } from './roles-manager.controller.js';

describe('RolesManagerController', () => {
  let controller: RolesManagerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesManagerController],
    }).compile();

    controller = module.get<RolesManagerController>(RolesManagerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
