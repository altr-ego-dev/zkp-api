import { Injectable } from '@nestjs/common';
import { SnarkVerificationService } from '../verify/services/snark-verification.service';
import { StarkVerificationService } from '../verify/services/stark-verification.service';
import { LegacyVerificationService } from '../verify/services/legacy-verification.service';
import { VerificationResponseDto } from '../verify/dto/response/verification-response.dto';
import { RegisterLegacyDto } from './dto/request/register-legacy.dto';
import { RegisterSnarkDto } from './dto/request/register-snark.dto';
import { RegisterStarkDto } from './dto/request/register-stark.dto';
import { RegisterResponseDto } from './dto/response/register-response.dto';

@Injectable()
export class RegisterService {
  constructor(
    private readonly snarkVerificationService: SnarkVerificationService,
    private readonly starkVerificationService: StarkVerificationService,
    private readonly legacyVerificationService: LegacyVerificationService,
  ) {}

  registerLegacy(dto: RegisterLegacyDto): RegisterResponseDto {
    const verification = this.legacyVerificationService.verify(
      dto.birthdateProof,
    );
    return this.register(verification);
  }

  async registerSnark(dto: RegisterSnarkDto): Promise<RegisterResponseDto> {
    const verification = await this.snarkVerificationService.verify(
      dto.birthdateProof,
    );
    return this.register(verification);
  }

  registerStark(dto: RegisterStarkDto): RegisterResponseDto {
    const verification = this.starkVerificationService.verify(
      dto.birthdateProof,
    );
    return this.register(verification);
  }

  private register(verification: VerificationResponseDto): RegisterResponseDto {
    return {
      ...verification,
      registered: verification.valid,
    };
  }
}
