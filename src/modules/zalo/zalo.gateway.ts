import type { AppInfo, CreateAppResult, GetAppInfoResponse } from 'zmp-openapi-nodejs';
import type { AppList, AppSlice } from 'zmp-openapi-nodejs/build/main/interface/app-slice.interface';
import type { BaseResult } from 'zmp-openapi-nodejs/build/main/interface/response.interface';
import type { CreateUpdatePaymentChannelResult, PaymentChannelRequest } from 'zmp-openapi-nodejs/build/main/interface/payment-channel.interface';

export type DeployMiniAppInput = {
  miniAppId: string;
  fileBuffer: Buffer;
  fileName: string;
  name: string;
  description: string;
};

export type DeployMiniAppOutput = {
  error: number;
  message: string;
  versionId?: number;
  entrypoint?: string;
};

export interface ZaloPartnerGateway {
  createMiniApp(appInfo: AppInfo): Promise<BaseResult & CreateAppResult>;
  listMiniApps(slice: AppSlice): Promise<BaseResult & AppList>;
  getMiniAppInfo(miniAppId: string): Promise<GetAppInfoResponse>;
  deployMiniApp(input: DeployMiniAppInput): Promise<DeployMiniAppOutput>;
  createPaymentChannel(request: PaymentChannelRequest): Promise<BaseResult & CreateUpdatePaymentChannelResult>;
}
