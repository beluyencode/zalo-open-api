import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class DeployMiniAppDto {
  @ApiPropertyOptional({ description: 'Version name' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ description: 'Version description' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}
