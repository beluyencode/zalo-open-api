import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { memoryStorage } from 'multer';
import { FileInterceptor } from '@nestjs/platform-express';

import { CreateMiniAppDto } from './dto/create-mini-app.dto';
import { CreatePaymentChannelDto } from './dto/create-payment-channel.dto';
import { DeployMiniAppDto } from './dto/deploy-mini-app.dto';
import { ListMiniAppsDto } from './dto/list-mini-apps.dto';
import { MiniAppsService } from './mini-apps.service';

@ApiTags('mini-apps')
@Controller('mini-apps')
export class MiniAppsController {
  constructor(private readonly miniAppsService: MiniAppsService) {}

  @Post()
  @ApiOperation({ summary: 'Create mini app' })
  createMiniApp(@Body() dto: CreateMiniAppDto) {
    return this.miniAppsService.createMiniApp(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List mini apps' })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 0 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  listMiniApps(@Query() dto: ListMiniAppsDto) {
    return this.miniAppsService.listMiniApps(dto);
  }

  @Get(':miniAppId')
  @ApiOperation({ summary: 'Get mini app details' })
  @ApiParam({ name: 'miniAppId', type: String })
  getMiniAppInfo(@Param('miniAppId') miniAppId: string) {
    return this.miniAppsService.getMiniAppInfo(miniAppId);
  }

  @Post(':miniAppId/deploy')
  @ApiOperation({ summary: 'Deploy mini app version' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        name: { type: 'string' },
        description: { type: 'string' },
      },
      required: ['file'],
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: { fileSize: 20 * 1024 * 1024 },
    }),
  )
  deployMiniApp(
    @Param('miniAppId') miniAppId: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: DeployMiniAppDto,
  ) {
    if (!file) {
      throw new BadRequestException('Missing zip file in field "file"');
    }

    if (!file.originalname.toLowerCase().endsWith('.zip')) {
      throw new BadRequestException('Deploy file must be a .zip archive');
    }

    return this.miniAppsService.deployMiniApp(miniAppId, file, dto);
  }

  @Post(':miniAppId/payment-channels')
  @ApiOperation({ summary: 'Create mini app payment channel' })
  createPaymentChannel(
    @Param('miniAppId') miniAppId: string,
    @Body() dto: CreatePaymentChannelDto,
  ) {
    return this.miniAppsService.createPaymentChannel(miniAppId, dto);
  }
}
