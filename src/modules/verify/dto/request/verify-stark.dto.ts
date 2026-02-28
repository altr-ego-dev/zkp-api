import { IsArray, IsNotEmpty, IsObject } from 'class-validator';

export class VerifyStarkDto {
  @IsObject()
  @IsNotEmpty()
  proof: Record<string, unknown>;

  @IsArray()
  @IsNotEmpty()
  publicInputs: number[];
}
