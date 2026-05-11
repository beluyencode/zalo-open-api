import { Module } from '@nestjs/common';

import { ZaloModule } from '../zalo/zalo.module';
import { MiniAppsController } from './mini-apps.controller';
import { MiniAppsService } from './mini-apps.service';

@Module({
  imports: [ZaloModule],
  controllers: [MiniAppsController],
  providers: [MiniAppsService],
})
export class MiniAppsModule {}
