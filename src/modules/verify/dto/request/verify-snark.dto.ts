import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class VerifySnarkDto {
  @ValidateNested()
  @Type(() => SnarkProofDto)
  @IsNotEmpty()
  proof: SnarkProofDto;

  @IsArray()
  @IsNotEmpty()
  publicSignals: string[];
}

export class SnarkProofDto {
  @IsArray()
  pi_a: string[];

  @IsArray({ each: true })
  pi_b: string[][];

  @IsArray()
  pi_c: string[];

  @IsString()
  protocol: string;

  @IsString()
  curve: string;
}
