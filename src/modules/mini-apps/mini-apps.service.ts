import { Inject, Injectable } from '@nestjs/common';
import type { AppInfo } from 'zmp-openapi-nodejs';
import type { PaymentChannelRequest } from 'zmp-openapi-nodejs/build/main/interface/payment-channel.interface';

import { ZALO_PARTNER_GATEWAY } from '../zalo/zalo.constants';
import type { ZaloPartnerGateway } from '../zalo/zalo.gateway';
import { CreateMiniAppDto } from './dto/create-mini-app.dto';
import { CreatePaymentChannelDto } from './dto/create-payment-channel.dto';
import { DeployMiniAppDto } from './dto/deploy-mini-app.dto';
import { ListMiniAppsDto } from './dto/list-mini-apps.dto';

@Injectable()
export class MiniAppsService {
  constructor(
    @Inject(ZALO_PARTNER_GATEWAY)
    private readonly zaloGateway: ZaloPartnerGateway,
  ) {}

  createMiniApp(dto: CreateMiniAppDto) {
    const payload: AppInfo = {
      appName: dto.appName,
      appDescription: dto.appDescription,
      appCategory: dto.appCategory,
      appLogoUrl: dto.appLogoUrl,
      coverUrl: dto.coverUrl,
      browsable: dto.browsable,
      zaloAppId: dto.zaloAppId,
      subCateIds: dto.subCateIds,
      typeOfBusiness: dto.typeOfBusiness,
    };

    return this.zaloGateway.createMiniApp(payload);
  }

  listMiniApps(dto: ListMiniAppsDto) {
    return this.zaloGateway.listMiniApps({
      offset: dto.offset,
      limit: dto.limit,
    });
  }

  getMiniAppInfo(miniAppId: string) {
    return this.zaloGateway.getMiniAppInfo(miniAppId);
  }

  deployMiniApp(miniAppId: string, file: Express.Multer.File, dto: DeployMiniAppDto) {
    const versionName = dto.name ?? `Deploy ${new Date().toISOString()}`;
    const description = dto.description ?? 'Deployed via wrapper service';

    return this.zaloGateway.deployMiniApp({
      miniAppId,
      fileBuffer: file.buffer,
      fileName: file.originalname,
      name: versionName,
      description,
    });
  }

  createPaymentChannel(miniAppId: string, dto: CreatePaymentChannelDto) {
    const request: PaymentChannelRequest = {
      miniAppId,
      method: dto.method,
      status: dto.status,
      redirectPath: dto.redirectPath,
      ...(dto.config ?? {}),
    } as PaymentChannelRequest;

    return this.zaloGateway.createPaymentChannel(request);
  }
}
