import { Module } from '@nestjs/common';
import { VerifyController } from './verify.controller';
import { SnarkVerificationService } from './services/snark-verification.service';
import { StarkVerificationService } from './services/stark-verification.service';
import { LegacyVerificationService } from './services/legacy-verification.service';

@Module({
  controllers: [VerifyController],
  providers: [
    SnarkVerificationService,
    StarkVerificationService,
    LegacyVerificationService,
  ],
  exports: [
    SnarkVerificationService,
    StarkVerificationService,
    LegacyVerificationService,
  ],
})
export class VerifyModule {}
