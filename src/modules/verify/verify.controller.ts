import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SnarkVerificationService } from './services/snark-verification.service';
import { VerifySnarkDto } from './dto/request/verify-snark.dto';
import { VerificationResponseDto } from './dto/response/verify-response.dto';
import { GenerateProofDto } from './dto/request/generate-proof.dto';
import { SnarkProofResponseDto } from './dto/response/snark-proof-response.dto';
import { StarkVerificationService } from './services/stark-verification.service';
import { StarkProofResponseDto } from './dto/response/stark-proof-response.dto';
import { VerifyStarkDto } from './dto/request/verify-stark.dto';

@ApiTags('verify')
@Controller('verify')
export class VerifyController {
  constructor(
    private readonly snarkService: SnarkVerificationService,
    private readonly starkService: StarkVerificationService,
  ) {}

  @Post('snark/generate-proof')
  @HttpCode(200)
  @ApiOperation({ summary: 'Generate a zk-SNARK proof (testing only)' })
  async generateSnarkProof(
    @Body() dto: GenerateProofDto,
  ): Promise<SnarkProofResponseDto> {
    return await this.snarkService.generateProof(dto);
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
    return await this.snarkService.verify(dto);
  }

  @Post('stark/generate-proof')
  @HttpCode(200)
  @ApiOperation({ summary: 'Generate a zk-STARK proof (testing only)' })
  generateStarkProof(@Body() dto: GenerateProofDto): StarkProofResponseDto {
    return this.starkService.generateProof(dto);
  }

  @Post('stark')
  @HttpCode(200)
  @ApiOperation({ summary: 'Verify a zk-STARK proof' })
  @ApiResponse({ status: 200, description: 'Verification complete' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  verifyStark(@Body() dto: VerifyStarkDto): VerificationResponseDto {
    return this.starkService.verify(dto);
  }
}
