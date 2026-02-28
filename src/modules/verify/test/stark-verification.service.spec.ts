import { Test, TestingModule } from '@nestjs/testing';
import { StarkVerificationService } from '../services/stark-verification.service';

describe('StarkVerificationService', () => {
  let service: StarkVerificationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StarkVerificationService],
    }).compile();

    service = module.get<StarkVerificationService>(StarkVerificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
