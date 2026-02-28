import { Test, TestingModule } from '@nestjs/testing';
import { SnarkVerificationService } from '../services/snark-verification.service';

describe('SnarkVerificationService', () => {
  let service: SnarkVerificationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SnarkVerificationService],
    }).compile();

    service = module.get<SnarkVerificationService>(SnarkVerificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
