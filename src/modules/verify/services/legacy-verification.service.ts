import { Injectable } from '@nestjs/common';
import { VerifyLegacyDto } from '../dto/request/verify-legacy.dto';
import { VerificationResponseDto } from '../dto/response/verification-response.dto';
import { VerificationProtocol } from '../../../models/enums/verification-protocol.enum';
import { VerificationFailReason } from '../../../models/enums/verification-fail-reason.enum';
import { MIN_AGE_DAYS } from '@altr-ego-dev/zkp-artifacts';
import { toDays } from '@altr-ego-dev/zkp-artifacts';

@Injectable()
export class LegacyVerificationService {
  verify(dto: VerifyLegacyDto): VerificationResponseDto {
    const now = new Date();

    const startTime = performance.now();
    const birthDays = toDays(dto.birthYear, dto.birthMonth, dto.birthDay);
    const currentDays = toDays(
      now.getFullYear(),
      now.getMonth() + 1,
      now.getDate(),
    );
    const valid = currentDays - birthDays >= BigInt(MIN_AGE_DAYS);
    const verificationTimeMs = performance.now() - startTime;
    const proofSizeBytes = Buffer.byteLength(JSON.stringify(dto), 'utf-8');

    return {
      valid,
      reason: !valid ? VerificationFailReason.INVALID_OUTPUT : undefined,
      protocol: VerificationProtocol.LEGACY,
      verificationTimeMs,
      proofSizeBytes,
    };
  }
}
