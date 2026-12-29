import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { NaoConformidadesService } from './nao-conformidades.service';

@Controller('nao-conformidades')
export class NaoConformidadesController {
  constructor(private readonly naoConformidadesService: NaoConformidadesService) {}

  @Post()
  create(@Body() dto: any) {
    return this.naoConformidadesService.create(dto);
  }

  @Get()
  findAll(@Query('inspecaoId') inspecaoId?: string) {
    if (inspecaoId) return this.naoConformidadesService.findByInspecao(inspecaoId);
    return this.naoConformidadesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.naoConformidadesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.naoConformidadesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.naoConformidadesService.remove(id);
  }
}
