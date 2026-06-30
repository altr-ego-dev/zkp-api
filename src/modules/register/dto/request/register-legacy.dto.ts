import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { VerifyLegacyDto } from '../../../verify/dto/request/verify-legacy.dto';
import { RegisterDto } from './register.dto';

export class RegisterLegacyDto extends RegisterDto {
  @ApiProperty({ type: VerifyLegacyDto })
  @ValidateNested()
  @Type(() => VerifyLegacyDto)
  @IsNotEmpty()
  birthdateProof: VerifyLegacyDto;
}
