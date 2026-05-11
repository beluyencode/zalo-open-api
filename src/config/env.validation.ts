export type AppEnv = {
  PORT?: string;
  ZALO_PARTNER_API_KEY: string;
  ZALO_PARTNER_ID: string;
  ZALO_PROXY_HOST?: string;
  ZALO_PROXY_PORT?: string;
};

export function validateEnv(config: Record<string, unknown>): AppEnv {
  const env = config as AppEnv;

  if (!env.ZALO_PARTNER_API_KEY) {
    throw new Error('Missing required env: ZALO_PARTNER_API_KEY');
  }

  if (!env.ZALO_PARTNER_ID) {
    throw new Error('Missing required env: ZALO_PARTNER_ID');
  }

  if (env.ZALO_PROXY_PORT && Number.isNaN(Number(env.ZALO_PROXY_PORT))) {
    throw new Error('ZALO_PROXY_PORT must be a number');
  }

  if (env.PORT && Number.isNaN(Number(env.PORT))) {
    throw new Error('PORT must be a number');
  }

  return env;
}
