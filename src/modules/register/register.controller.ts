import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RegisterLegacyDto } from './dto/request/register-legacy.dto';
import { RegisterSnarkDto } from './dto/request/register-snark.dto';
import { RegisterStarkDto } from './dto/request/register-stark.dto';
import { RegisterResponseDto } from './dto/response/register-response.dto';
import { RegisterService } from './register.service';

@ApiTags('register')
@Controller('register')
export class RegisterController {
  constructor(private readonly registerService: RegisterService) {}

  @Post('legacy')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Register using a plain birthdate proof (no zero-knowledge)',
  })
  @ApiResponse({ status: 200, description: 'Registration complete' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  registerLegacy(@Body() dto: RegisterLegacyDto): RegisterResponseDto {
    return this.registerService.registerLegacy(dto);
  }

  @Post('snark')
  @HttpCode(200)
  @ApiOperation({ summary: 'Register using a zk-SNARK birthdate proof' })
  @ApiResponse({ status: 200, description: 'Registration complete' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  @ApiResponse({ status: 422, description: 'Proof is invalid' })
  async registerSnark(
    @Body() dto: RegisterSnarkDto,
  ): Promise<RegisterResponseDto> {
    return await this.registerService.registerSnark(dto);
  }

  @Post('stark')
  @HttpCode(200)
  @ApiOperation({ summary: 'Register using a zk-STARK birthdate proof' })
  @ApiResponse({ status: 200, description: 'Registration complete' })
  @ApiResponse({ status: 400, description: 'Invalid request body' })
  registerStark(@Body() dto: RegisterStarkDto): RegisterResponseDto {
    return this.registerService.registerStark(dto);
  }
}
