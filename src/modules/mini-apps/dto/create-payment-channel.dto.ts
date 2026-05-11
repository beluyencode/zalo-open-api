import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsObject, IsOptional, IsString } from 'class-validator';
import { PaymentMethod, PaymentStatus } from 'zmp-openapi-nodejs';

export class CreatePaymentChannelDto {
  @ApiProperty({ enum: PaymentMethod })
  @IsEnum(PaymentMethod)
  method!: PaymentMethod;

  @ApiPropertyOptional({ enum: PaymentStatus })
  @IsOptional()
  @IsEnum(PaymentStatus)
  status?: PaymentStatus;

  @ApiPropertyOptional({ description: 'Redirect path after payment' })
  @IsOptional()
  @IsString()
  redirectPath?: string;

  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: true,
    description: 'Provider-specific payment fields (e.g. merchantAppId, key1, key2, terminalId...)',
  })
  @IsOptional()
  @IsObject()
  config?: Record<string, unknown>;
}
