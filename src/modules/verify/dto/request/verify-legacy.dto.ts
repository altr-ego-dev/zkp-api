import { ClientTimingDto } from './client-timing.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Max, Min } from 'class-validator';

export class VerifyLegacyDto extends ClientTimingDto {
  @ApiProperty({ example: 1990 })
  @IsInt()
  @Min(1900)
  @Max(2100)
  birthYear: number;

  @ApiProperty({ example: 11 })
  @IsInt()
  @Min(1)
  @Max(12)
  birthMonth: number;

  @ApiProperty({ example: 27 })
  @IsInt()
  @Min(1)
  @Max(31)
  birthDay: number;
}
