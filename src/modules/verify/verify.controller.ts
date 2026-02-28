import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SnarkVerificationService } from './services/snark-verification.service';
import { VerifySnarkDto } from './dto/request/verify-snark.dto';
import { VerificationResponseDto } from './dto/response/verify-response.dto';
import { GenerateSnarkProofDto } from './dto/request/generate-stark-proof.dto';
import { SnarkProofResponseDto } from './dto/response/snark-proof-response.dto';

@ApiTags('verify')
@Controller('verify')
export class VerifyController {
  constructor(private readonly snarkService: SnarkVerificationService) {}

  @Post('snark/generate-proof')
  @HttpCode(200)
  @ApiOperation({ summary: 'Generate a zk-SNARK proof (testing only)' })
  async generateSnarkProof(
    @Body() dto: GenerateSnarkProofDto,
  ): Promise<SnarkProofResponseDto> {
    return this.snarkService.generateProof(dto);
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
}
