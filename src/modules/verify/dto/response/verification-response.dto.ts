import { VerificationFailReason } from '../../../../models/enums/verification-fail-reason.enum';
import { VerificationProtocol } from '../../../../models/enums/verification-protocol.enum';

export class VerificationResponseDto {
  valid: boolean;
  reason?: VerificationFailReason;
  protocol: VerificationProtocol;
  verificationTimeMs?: number;
  proofSizeBytes?: number;
}
