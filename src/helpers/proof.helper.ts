import { VerificationProtocol } from '../models/enums/verification-protocol.enum';
import { VerificationResponseDto } from '../modules/verify/dto/response/verification-response.dto';

// Proof date

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * The date a SNARK/STARK proof was made against is chosen by the client, so
 * the server must check it. It must be today, allowing one day either way
 * because the client may use its local date while the server uses UTC.
 */
export const MAX_PROOF_DATE_SKEW_DAYS = 1;

export function isProofDateCurrent(
  year: number,
  month: number,
  day: number,
  now: Date = new Date(),
): boolean {
  if (![year, month, day].every(Number.isInteger)) {
    return false;
  }
  const proofDate = Date.UTC(year, month - 1, day);
  const check = new Date(proofDate);
  // Reject impossible dates such as 2026-02-31, which Date.UTC would roll over.
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return false;
  }
  const today = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );
  return Math.abs(proofDate - today) <= MAX_PROOF_DATE_SKEW_DAYS * DAY_MS;
}

// Proof timing log

/**
 * One JSON line per verification attempt on stdout. Timings are deliberately
 * kept out of the database; collect them from the server logs.
 */
export function logProofTiming(entry: {
  userId: string;
  protocol: VerificationProtocol;
  generationTimeMs?: number;
  result: VerificationResponseDto;
}): void {
  console.log(
    JSON.stringify({
      event: 'proof_verification',
      at: new Date().toISOString(),
      userId: entry.userId,
      protocol: entry.protocol,
      valid: entry.result.valid,
      reason: entry.result.reason ?? null,
      generationTimeMs: entry.generationTimeMs ?? null,
      verificationTimeMs: entry.result.verificationTimeMs ?? null,
      proofSizeBytes: entry.result.proofSizeBytes ?? null,
    }),
  );
}
