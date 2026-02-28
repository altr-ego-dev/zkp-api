import { IsDateString } from 'class-validator';

export class VerifyPlainDto {
  @IsDateString()
  birthDate: string;
}
