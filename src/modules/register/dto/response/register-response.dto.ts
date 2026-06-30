import { VerificationResponseDto } from '../../../verify/dto/response/verification-response.dto';

export class RegisterResponseDto extends VerificationResponseDto {
  registered: boolean;
}
