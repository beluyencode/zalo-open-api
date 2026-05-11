import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AppCategory } from 'zmp-openapi-nodejs';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export enum TypeOfBusiness {
  COMPANY = 'COMPANY',
  PERSONAL = 'PERSONAL',
  ORGANIZATION = 'ORGANIZATION',
}

export class CreateMiniAppDto {
  @ApiProperty({ minLength: 3, maxLength: 50 })
  @IsString()
  @Length(3, 50)
  appName!: string;

  @ApiProperty({ minLength: 20, maxLength: 500 })
  @IsString()
  @Length(20, 500)
  appDescription!: string;

  @ApiProperty({ enum: AppCategory })
  @IsEnum(AppCategory)
  appCategory!: AppCategory;

  @ApiProperty({ description: 'Public URL to app logo' })
  @IsString()
  appLogoUrl!: string;

  @ApiPropertyOptional({ description: 'Public URL to app cover image' })
  @IsOptional()
  @IsString()
  coverUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  browsable?: boolean;

  @ApiPropertyOptional({ description: 'Use an existing zalo app id if available' })
  @IsOptional()
  @IsString()
  zaloAppId?: string;

  @ApiPropertyOptional({ type: [Number], description: 'Sub category ids' })
  @IsOptional()
  @IsArray()
  subCateIds?: number[];

  @ApiPropertyOptional({ enum: TypeOfBusiness })
  @IsOptional()
  @IsEnum(TypeOfBusiness)
  typeOfBusiness?: TypeOfBusiness;
}
