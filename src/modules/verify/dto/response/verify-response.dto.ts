import { VerificationProtocol } from '../../../../models/enums/verification-protocol.enum';

export class VerificationResponseDto {
  valid: boolean;
  method: VerificationProtocol;
  verificationTimeMs: number;
  proofSizeBytes: number | null;
  error: string | null;
}
