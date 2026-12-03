import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { SnarkVerificationService } from './services/snark-verification.service';
import { VerifySnarkDto } from './dto/request/verify-snark.dto';
import { VerificationResponseDto } from './dto/response/verification-response.dto';
import { GenerateProofDto } from './dto/request/generate-proof.dto';
import { SnarkProofResponseDto } from './dto/response/snark-proof-response.dto';
import { StarkVerificationService } from './services/stark-verification.service';
import { StarkProofResponseDto } from './dto/response/stark-proof-response.dto';
import { VerifyStarkDto } from './dto/request/verify-stark.dto';
import { VerifyLegacyDto } from './dto/request/verify-legacy.dto';
import { LegacyVerificationService } from './services/legacy-verification.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/auth.types';
import { UsersService } from '../users/users.service';
import { VerificationProtocol } from '../../models/enums/verification-protocol.enum';
import { logProofTiming } from '../../helpers/proof.helper';

@ApiTags('verify')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'Missing or invalid token' })
@UseGuards(JwtAuthGuard)
@Controller('verify')
export class VerifyController {
  constructor(
    private readonly snarkVerificationService: SnarkVerificationService,
    private readonly starkVerificationService: StarkVerificationService,
    private readonly legacyVerificationService: LegacyVerificationService,
    private readonly usersService: UsersService,
  ) {}

  /**
   * Logs the attempt and, if the proof is valid, stores the submitted payload
   * (without the client timing) on the caller's row.
   */
  private async record(
    user: AuthUser,
    protocol: VerificationProtocol,
    payload: object,
    generationTimeMs: number | undefined,
    result: VerificationResponseDto,
  ): Promise<VerificationResponseDto> {
    logProofTiming({ userId: user.userId, protocol, generationTimeMs, result });
    if (result.valid) {
      await this.usersService.setProof(user.userId, protocol, payload);
    }
    return result;
  }

  @Post('snark/generate-proof')
  @HttpCode(200)
  @ApiOperation({ summary: 'Generate a zk-SNARK proof (testing only)' })
  async generateSnarkProof(
    @Body() dto: GenerateProofDto,
  ): Promise<SnarkProofResponseDto> {
    return await this.snarkVerificationService.generateProof(dto);
  }

  @Post('snark')
  @HttpCode(200)
  @ApiOperation({ summary: 'Verify a zk-SNARK proof' })
  @ApiResponse({ status: 200, description: 'Proof is valid' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  @ApiResponse({ status: 422, description: 'Proof is invalid' })
  async verifySnark(
    @Body() dto: VerifySnarkDto,
    @CurrentUser() user: AuthUser,
  ): Promise<VerificationResponseDto> {
    const { generationTimeMs, ...payload } = dto;
    const result = await this.snarkVerificationService.verify(payload);
    return this.record(
      user,
      VerificationProtocol.SNARK,
      payload,
      generationTimeMs,
      result,
    );
  }

  @Post('stark/generate-proof')
  @HttpCode(200)
  @ApiOperation({ summary: 'Generate a zk-STARK proof (testing only)' })
  generateStarkProof(@Body() dto: GenerateProofDto): StarkProofResponseDto {
    return this.starkVerificationService.generateProof(dto);
  }

  @Post('stark')
  @HttpCode(200)
  @ApiOperation({ summary: 'Verify a zk-STARK proof' })
  @ApiResponse({ status: 200, description: 'Verification complete' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  async verifyStark(
    @Body() dto: VerifyStarkDto,
    @CurrentUser() user: AuthUser,
  ): Promise<VerificationResponseDto> {
    const { generationTimeMs, ...payload } = dto;
    const result = this.starkVerificationService.verify(payload);
    return this.record(
      user,
      VerificationProtocol.STARK,
      payload,
      generationTimeMs,
      result,
    );
  }

  @Post('legacy')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Verify age using plain birthdate (no zero-knowledge)',
  })
  @ApiResponse({ status: 200, description: 'Verification complete' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  async verifyLegacy(
    @Body() dto: VerifyLegacyDto,
    @CurrentUser() user: AuthUser,
  ): Promise<VerificationResponseDto> {
    const { generationTimeMs, ...payload } = dto;
    const result = this.legacyVerificationService.verify(payload);
    return this.record(
      user,
      VerificationProtocol.LEGACY,
      payload,
      generationTimeMs,
      result,
    );
  }
}
