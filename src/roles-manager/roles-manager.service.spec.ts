import { Test, TestingModule } from '@nestjs/testing';
import { RolesManagerService } from './roles-manager.service.js';

describe('RolesManagerService', () => {
  let service: RolesManagerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RolesManagerService],
    }).compile();

    service = module.get<RolesManagerService>(RolesManagerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
