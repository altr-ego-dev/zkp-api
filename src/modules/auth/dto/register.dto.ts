import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { getAlpha2Codes } from 'i18n-iso-countries';

// Same source as the web's country picker (includes XK, Kosovo).
const COUNTRY_CODES = Object.keys(getAlpha2Codes());

export class RegisterDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  /** ISO 3166-1 alpha-2 code, e.g. "HR". */
  @IsIn(COUNTRY_CODES, {
    message: 'country must be an ISO 3166-1 alpha-2 code',
  })
  country!: string;
}
