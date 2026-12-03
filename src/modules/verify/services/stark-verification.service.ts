import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { instantiateScript } from '@guildofweavers/genstark';
import {
  AGE_VERIFIER_SOURCE,
  buildProverParams,
  buildVerifierParams,
} from '@altr-ego-dev/zkp-artifacts';
import { GenerateProofDto } from '../dto/request/generate-proof.dto';
import { VerifyStarkDto } from '../dto/request/verify-stark.dto';
import { StarkProofResponseDto } from '../dto/response/stark-proof-response.dto';
import { VerificationResponseDto } from '../dto/response/verification-response.dto';
import { VerificationProtocol } from '../../../models/enums/verification-protocol.enum';
import { VerificationFailReason } from '../../../models/enums/verification-fail-reason.enum';
import { isProofDateCurrent } from '../../../helpers/proof.helper';

@Injectable()
export class StarkVerificationService {
  private readonly stark = instantiateScript(Buffer.from(AGE_VERIFIER_SOURCE));

  generateProof(dto: GenerateProofDto): StarkProofResponseDto {
    const now = new Date();
    const currentDate = {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
    };

    let params: ReturnType<typeof buildProverParams>;

    try {
      params = buildProverParams(
        { year: dto.birthYear, month: dto.birthMonth, day: dto.birthDay },
        currentDate,
      );
    } catch {
      throw new InternalServerErrorException(
        'Cannot generate proof: person does not meet minimum age requirement',
      );
    }

    try {
      const startTime = performance.now();
      const proof = this.stark.prove(params.assertions, params.inputs);
      const generationTimeMs = performance.now() - startTime;
      const serialized = this.stark.serialize(proof);

      return {
        proof: Buffer.from(serialized).toString('base64'),
        generationTimeMs,
      };
    } catch (e) {
      console.error(e);
      throw new InternalServerErrorException(
        `STARK proof generation failed: ${e}`,
      );
    }
  }

  verify(dto: VerifyStarkDto): VerificationResponseDto {
    if (
      !isProofDateCurrent(dto.currentYear, dto.currentMonth, dto.currentDay)
    ) {
      return {
        valid: false,
        reason: VerificationFailReason.INVALID_DATE,
        protocol: VerificationProtocol.STARK,
      };
    }

    const currentDate = {
      year: dto.currentYear,
      month: dto.currentMonth,
      day: dto.currentDay,
    };

    const params = buildVerifierParams(currentDate);
    const proofBytes = Buffer.from(dto.proof, 'base64');
    const proofSizeBytes = proofBytes.length;

    let proof: ReturnType<typeof this.stark.parse>;

    try {
      proof = this.stark.parse(proofBytes);
    } catch {
      return {
        valid: false,
        reason: VerificationFailReason.INVALID_PROOF,
        protocol: VerificationProtocol.STARK,
      };
    }

    let valid: boolean;
    let verificationTimeMs: number;

    try {
      const startTime = performance.now();
      valid = this.stark.verify(params.assertions, proof);
      verificationTimeMs = performance.now() - startTime;
    } catch (e) {
      console.error(e);
      throw new InternalServerErrorException(`STARK verification failed: ${e}`);
    }

    return {
      valid,
      reason: !valid ? VerificationFailReason.INVALID_OUTPUT : undefined,
      protocol: VerificationProtocol.STARK,
      verificationTimeMs,
      proofSizeBytes,
    };
  }
}
