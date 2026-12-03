import { VerificationProtocol } from '../../models/enums/verification-protocol.enum';

export interface User {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  age_verified: boolean;
  protocol: VerificationProtocol | null;
  proof: unknown;
  verified_at: string | null;
  created_at: string;
}

export type PublicUser = Omit<User, 'password_hash'>;

export function toPublicUser(user: User): PublicUser {
  const publicUser: PublicUser & { password_hash?: string } = { ...user };
  delete publicUser.password_hash;
  return publicUser;
}
