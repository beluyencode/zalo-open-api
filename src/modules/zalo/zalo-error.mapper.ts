import { BadGatewayException, InternalServerErrorException } from '@nestjs/common';

export function mapZaloSdkError(error: unknown): Error {
  if (error instanceof Error) {
    return new BadGatewayException(error.message);
  }

  return new InternalServerErrorException('Unknown Zalo SDK error');
}
