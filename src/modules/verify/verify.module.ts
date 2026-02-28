import { Module } from '@nestjs/common';
import { VerifyController } from './verify.controller';
import { SnarkVerificationService } from './services/snark-verification.service';
import { StarkVerificationService } from './services/stark-verification.service';
import { PlainVerificationService } from './services/plain-verification.service';

@Module({
  controllers: [VerifyController],
  providers: [
    SnarkVerificationService,
    StarkVerificationService,
    PlainVerificationService,
  ],
})
export class VerifyModule {}
