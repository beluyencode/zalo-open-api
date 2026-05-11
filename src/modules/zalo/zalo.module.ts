import { Module } from '@nestjs/common';

import { ZALO_PARTNER_GATEWAY } from './zalo.constants';
import { ZaloSdkGateway } from './zalo-sdk.gateway';

@Module({
  providers: [
    {
      provide: ZALO_PARTNER_GATEWAY,
      useClass: ZaloSdkGateway,
    },
  ],
  exports: [ZALO_PARTNER_GATEWAY],
})
export class ZaloModule {}
