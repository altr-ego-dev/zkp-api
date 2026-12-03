import { VerificationProtocol } from '../../models/enums/verification-protocol.enum';

export interface User {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  country: string;
  age_verified: boolean;
  protocol: VerificationProtocol | null;
  proof: unknown;
  verified_at: string | null;
  created_at: string;
}

/**
 * The user as the API returns it: camelCase, without `password_hash`.
 * Fields are listed explicitly, so a new column never leaks into responses by accident.
 */
export interface PublicUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  country: string;
  ageVerified: boolean;
  protocol: VerificationProtocol | null;
  proof: unknown;
  verifiedAt: string | null;
  createdAt: string;
}

export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    email: user.email,
    firstName: user.first_name,
    lastName: user.last_name,
    country: user.country,
    ageVerified: user.age_verified,
    protocol: user.protocol,
    proof: user.proof,
    verifiedAt: user.verified_at,
    createdAt: user.created_at,
  };
}
