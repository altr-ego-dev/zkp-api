import { Test, TestingModule } from '@nestjs/testing';
import { VerifyController } from '../verify.controller';
import { SnarkVerificationService } from '../services/snark-verification.service';
import { StarkVerificationService } from '../services/stark-verification.service';
import { LegacyVerificationService } from '../services/legacy-verification.service';
import { UsersService } from '../../users/users.service';

describe('VerifyController', () => {
  let controller: VerifyController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VerifyController],
      providers: [
        { provide: SnarkVerificationService, useValue: {} },
        { provide: StarkVerificationService, useValue: {} },
        { provide: LegacyVerificationService, useValue: {} },
        { provide: UsersService, useValue: {} },
      ],
    }).compile();

    controller = module.get<VerifyController>(VerifyController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
