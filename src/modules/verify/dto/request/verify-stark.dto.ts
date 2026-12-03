import { ClientTimingDto } from './client-timing.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, Min } from 'class-validator';

export class VerifyStarkDto extends ClientTimingDto {
  @ApiProperty({
    description: 'Base64-encoded STARK proof',
    example: '<base64 string from generate-proof endpoint>',
  })
  @IsString()
  proof: string;

  @ApiProperty({ example: 2026 })
  @IsInt()
  @Min(1900)
  currentYear: number;

  @ApiProperty({ example: 3 })
  @IsInt()
  @Min(1)
  currentMonth: number;

  @ApiProperty({ example: 4 })
  @IsInt()
  @Min(1)
  currentDay: number;
}
