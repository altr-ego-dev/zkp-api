import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, Min } from 'class-validator';

/**
 * Optional client-measured timing sent along with a proof. It is logged to
 * stdout and is not part of the proof: the controller strips it before
 * verifying and storing.
 */
export class ClientTimingDto {
  @ApiPropertyOptional({
    description: 'Client-side proof generation time in milliseconds',
    example: 412.7,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  generationTimeMs?: number;
}
