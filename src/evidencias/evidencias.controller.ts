import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { EvidenciasService } from './evidencias.service';

@Controller('evidencias')
export class EvidenciasController {
  constructor(private readonly evidenciasService: EvidenciasService) {}

  @Post()
  create(@Body() dto: any) {
    return this.evidenciasService.create(dto);
  }

  @Get()
  findAll(@Query('inspecaoId') inspecaoId?: string) {
    if (inspecaoId) return this.evidenciasService.findByInspecao(inspecaoId);
    return this.evidenciasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.evidenciasService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.evidenciasService.remove(id);
  }
}
