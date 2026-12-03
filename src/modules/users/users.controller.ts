import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/auth.types';
import { PublicUser, toPublicUser } from './user.entity';
import { UsersService } from './users.service';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: "Get the caller's account and proof state" })
  @ApiResponse({
    status: 200,
    description: 'The caller, without password hash',
  })
  @ApiResponse({ status: 401, description: 'Missing or invalid token' })
  @ApiResponse({ status: 404, description: 'Account no longer exists' })
  async getMe(@CurrentUser() user: AuthUser): Promise<PublicUser> {
    const row = await this.usersService.findById(user.userId);
    if (!row) {
      throw new NotFoundException('User not found');
    }
    return toPublicUser(row);
  }

  @Delete('me/proof')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: "Delete the caller's stored proof" })
  @ApiResponse({ status: 204, description: 'Proof deleted' })
  @ApiResponse({ status: 401, description: 'Missing or invalid token' })
  @ApiResponse({ status: 404, description: 'Account no longer exists' })
  async deleteProof(@CurrentUser() user: AuthUser): Promise<void> {
    await this.usersService.clearProof(user.userId);
  }
}
