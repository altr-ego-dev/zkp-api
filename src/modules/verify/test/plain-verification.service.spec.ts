import { Test, TestingModule } from '@nestjs/testing';
import { LegacyVerificationService } from '../services/legacy-verification.service';

describe('LegacyVerificationService', () => {
  let service: LegacyVerificationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LegacyVerificationService],
    }).compile();

    service = module.get<LegacyVerificationService>(LegacyVerificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
