import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { VerifySnarkDto } from '../dto/request/verify-snark.dto';
import * as snarkjs from 'snarkjs';
import vkey from '@altr-ego-dev/zkp-artifacts/snark/vkey';
import { VerificationResponseDto } from '../dto/response/verify-response.dto';
import { VerificationFailReason } from '../../../models/enums/verification-fail-reason.enum';
import { VerificationProtocol } from '../../../models/enums/verification-protocol.enum';
import { GenerateSnarkProofDto } from '../dto/request/generate-stark-proof.dto';
import { SnarkProofResponseDto } from '../dto/response/snark-proof-response.dto';

@Injectable()
export class SnarkVerificationService {
  async verify(dto: VerifySnarkDto): Promise<VerificationResponseDto> {
    let isCryptoValid: boolean;
    let verificationTimeMs: number;

    // Always check the integrity of the cryptographic proof BEFORE
    // checking if the data meets the criteria (isValid output at the start of dto.publicSignals).
    try {
      const startTime = performance.now();
      isCryptoValid = await snarkjs.groth16.verify(
        vkey,
        dto.publicSignals,
        dto.proof,
      );
      verificationTimeMs = performance.now() - startTime;
    } catch (e) {
      console.error(e);
      throw new InternalServerErrorException(
        `zk-SNARK verification failed: ${e}`,
      );
    }

    // The cryptographic proof is not integral.
    if (!isCryptoValid) {
      return {
        valid: false,
        reason: VerificationFailReason.INVALID_PROOF,
        protocol: VerificationProtocol.SNARK,
      };
    }

    // The cryptographic proof is integral,
    // check if data meets the criteria at dto.publicSignals[0].
    // However this value is a string: '0' or '1'.
    // Convert it to int first and then to boolean.
    const valid = Boolean(Number(dto.publicSignals[0]));

    const proofSizeBytes = Buffer.byteLength(
      JSON.stringify(dto.proof),
      'utf-8',
    );

    return {
      valid,
      reason: !valid ? VerificationFailReason.INVALID_OUTPUT : undefined,
      protocol: VerificationProtocol.SNARK,
      verificationTimeMs,
      proofSizeBytes,
    };
  }

  async generateProof(
    dto: GenerateSnarkProofDto,
  ): Promise<SnarkProofResponseDto> {
    const now = new Date();
    const input = {
      ...dto,
      currentYear: now.getFullYear(),
      currentMonth: now.getMonth() + 1,
      currentDay: now.getDate(),
    };

    try {
      const zkeyPath =
        require.resolve('@altr-ego-dev/zkp-artifacts/snark/zkey');
      const wasmPath =
        require.resolve('@altr-ego-dev/zkp-artifacts/snark/wasm');

      return await snarkjs.groth16.fullProve(input, wasmPath, zkeyPath);
    } catch (e) {
      console.error(e);
      throw new InternalServerErrorException(`Proof generation failed: ${e}`);
    }
  }
}
