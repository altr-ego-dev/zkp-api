import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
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

@ApiTags('verify')
@Controller('verify')
export class VerifyController {
  constructor(
    private readonly snarkVerificationService: SnarkVerificationService,
    private readonly starkVerificationService: StarkVerificationService,
    private readonly legacyVerificationService: LegacyVerificationService,
  ) {}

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
  ): Promise<VerificationResponseDto> {
    return await this.snarkVerificationService.verify(dto);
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
  verifyStark(@Body() dto: VerifyStarkDto): VerificationResponseDto {
    return this.starkVerificationService.verify(dto);
  }

  @Post('legacy')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Verify age using plain birthdate (no zero-knowledge)',
  })
  @ApiResponse({ status: 200, description: 'Verification complete' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  verifyLegacy(@Body() dto: VerifyLegacyDto): VerificationResponseDto {
    return this.legacyVerificationService.verify(dto);
  }
}
