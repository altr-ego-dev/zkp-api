import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { VerifySnarkDto } from '../../../verify/dto/request/verify-snark.dto';
import { RegisterDto } from './register.dto';

export class RegisterSnarkDto extends RegisterDto {
  @ApiProperty({ type: VerifySnarkDto })
  @ValidateNested()
  @Type(() => VerifySnarkDto)
  @IsNotEmpty()
  birthdateProof: VerifySnarkDto;
}
