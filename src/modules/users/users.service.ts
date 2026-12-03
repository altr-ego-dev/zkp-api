import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../supabase/supabase.module';
import { VerificationProtocol } from '../../models/enums/verification-protocol.enum';
import { User } from './user.entity';

interface CreateUserInput {
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  country: string;
}

@Injectable()
export class UsersService {
  private readonly usersTable = 'users';

  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  async findByEmail(email: string): Promise<User | null> {
    const { data, error } = await this.supabase
      .from(this.usersTable)
      .select('*')
      .eq('email', email)
      .maybeSingle<User>();

    if (error) {
      throw new InternalServerErrorException(error.message);
    }
    return data;
  }

  async findById(id: string): Promise<User | null> {
    const { data, error } = await this.supabase
      .from(this.usersTable)
      .select('*')
      .eq('id', id)
      .maybeSingle<User>();

    if (error) {
      throw new InternalServerErrorException(error.message);
    }
    return data;
  }

  async create(input: CreateUserInput): Promise<User> {
    const { data, error } = await this.supabase
      .from(this.usersTable)
      .insert({
        email: input.email,
        password_hash: input.passwordHash,
        first_name: input.firstName,
        last_name: input.lastName,
        country: input.country,
      })
      .select('*')
      .single<User>();

    if (error) {
      throw new InternalServerErrorException(error.message);
    }
    return data;
  }

  async setProof(
    id: string,
    protocol: VerificationProtocol,
    proof: unknown,
  ): Promise<void> {
    const { error } = await this.supabase
      .from(this.usersTable)
      .update({
        protocol,
        proof,
        age_verified: true,
        verified_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async clearProof(id: string): Promise<void> {
    const { error } = await this.supabase
      .from(this.usersTable)
      .update({
        protocol: null,
        proof: null,
        age_verified: false,
        verified_at: null,
      })
      .eq('id', id);

    if (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}
