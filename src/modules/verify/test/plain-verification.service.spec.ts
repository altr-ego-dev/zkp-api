import { Test, TestingModule } from '@nestjs/testing';
import { PlainVerificationService } from '../services/plain-verification.service';

describe('PlainVerificationService', () => {
  let service: PlainVerificationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlainVerificationService],
    }).compile();

    service = module.get<PlainVerificationService>(PlainVerificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
