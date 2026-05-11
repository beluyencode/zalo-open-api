import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { validateEnv } from './config/env.validation';
import { MiniAppsModule } from './modules/mini-apps/mini-apps.module';
import { ZaloModule } from './modules/zalo/zalo.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    ZaloModule,
    MiniAppsModule,
  ],
})
export class AppModule {}
