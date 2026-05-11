import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Readable } from 'stream';
import { PartnerClient } from 'zmp-openapi-nodejs';
import type { AppInfo, CreateAppResult, GetAppInfoResponse } from 'zmp-openapi-nodejs';
import type { AppList, AppSlice } from 'zmp-openapi-nodejs/build/main/interface/app-slice.interface';
import type { BaseResult } from 'zmp-openapi-nodejs/build/main/interface/response.interface';
import type {
  CreateUpdatePaymentChannelResult,
  PaymentChannelRequest,
} from 'zmp-openapi-nodejs/build/main/interface/payment-channel.interface';
import type { Proxy } from 'zmp-openapi-nodejs/build/main/interface/proxy.interface';

import { mapZaloSdkError } from './zalo-error.mapper';
import { DeployMiniAppInput, DeployMiniAppOutput, ZaloPartnerGateway } from './zalo.gateway';

@Injectable()
export class ZaloSdkGateway implements ZaloPartnerGateway {
  private readonly client: PartnerClient;

  constructor(private readonly configService: ConfigService) {
    const partnerApiKey = this.configService.get<string>('ZALO_PARTNER_API_KEY', { infer: true }) ?? '';
    const partnerId = this.configService.get<string>('ZALO_PARTNER_ID', { infer: true }) ?? '';
    const proxyHost = this.configService.get<string>('ZALO_PROXY_HOST', { infer: true });
    const proxyPort = this.configService.get<string>('ZALO_PROXY_PORT', { infer: true });

    const proxy: Proxy | undefined =
      proxyHost && proxyPort
        ? {
            host: proxyHost,
            port: Number(proxyPort),
          }
        : undefined;

    this.client = new PartnerClient(partnerApiKey, partnerId, proxy);
  }

  async createMiniApp(appInfo: AppInfo): Promise<BaseResult & CreateAppResult> {
    try {
      const result = await this.client.createMiniApp(appInfo);
      this.assertSuccess(result.error, result.message);
      return result;
    } catch (error) {
      throw mapZaloSdkError(error);
    }
  }

  async listMiniApps(slice: AppSlice): Promise<BaseResult & AppList> {
    try {
      const zaloAppId = slice.zaloAppId ?? this.configService.get<string>('ZALO_PARTNER_ID', { infer: true });
      const result = await this.client.getMiniApps({
        ...slice,
        zaloAppId,
      });
      this.assertSuccess(result.error, result.message);
      return result;
    } catch (error) {
      throw mapZaloSdkError(error);
    }
  }

  async getMiniAppInfo(miniAppId: string): Promise<GetAppInfoResponse> {
    try {
      const result = await this.client.getAppInfo({ miniAppId });
      this.assertSuccess(result.error, result.message);
      return result;
    } catch (error) {
      throw mapZaloSdkError(error);
    }
  }

  async deployMiniApp(input: DeployMiniAppInput): Promise<DeployMiniAppOutput> {
    try {
      const stream = Readable.from(input.fileBuffer) as any;
      const result = await this.client.deployMiniApp({
        miniAppId: input.miniAppId,
        file: stream,
        name: input.name,
        description: input.description,
      });

      this.assertSuccess(result.error, result.message);
      return result;
    } catch (error) {
      throw mapZaloSdkError(error);
    }
  }

  async createPaymentChannel(
    request: PaymentChannelRequest,
  ): Promise<BaseResult & CreateUpdatePaymentChannelResult> {
    try {
      const result = await this.client.createPaymentChannel(request);
      this.assertSuccess(result.error, result.message);
      return result;
    } catch (error) {
      throw mapZaloSdkError(error);
    }
  }

  private assertSuccess(error: number, message: string): void {
    if (error !== 0) {
      throw mapZaloSdkError(new Error(`Zalo API error ${error}: ${message}`));
    }
  }
}
