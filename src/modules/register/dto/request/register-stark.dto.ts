import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { VerifyStarkDto } from '../../../verify/dto/request/verify-stark.dto';
import { RegisterDto } from './register.dto';

export class RegisterStarkDto extends RegisterDto {
  @ApiProperty({ type: VerifyStarkDto })
  @ValidateNested()
  @Type(() => VerifyStarkDto)
  @IsNotEmpty()
  birthdateProof: VerifyStarkDto;
}
