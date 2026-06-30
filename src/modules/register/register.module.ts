import { Module } from '@nestjs/common';
import { VerifyModule } from '../verify/verify.module';
import { RegisterController } from './register.controller';
import { RegisterService } from './register.service';

@Module({
  imports: [VerifyModule],
  controllers: [RegisterController],
  providers: [RegisterService],
})
export class RegisterModule {}
