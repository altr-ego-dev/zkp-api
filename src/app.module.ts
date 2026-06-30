import { Module } from '@nestjs/common';
import { VerifyModule } from './modules/verify/verify.module';
import { RegisterModule } from './modules/register/register.module';

@Module({
  imports: [VerifyModule, RegisterModule],
})
export class AppModule {}
