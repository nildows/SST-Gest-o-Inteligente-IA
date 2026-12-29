import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TiposInspecaoService } from './tipos-inspecao.service';

@Controller('tipos-inspecao')
export class TiposInspecaoController {
  constructor(private readonly tiposInspecaoService: TiposInspecaoService) {}

  @Post()
  create(@Body() dto: any) {
    return this.tiposInspecaoService.create(dto);
  }

  @Get()
  findAll() {
    return this.tiposInspecaoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tiposInspecaoService.findOne(id);
  }

  @Get('codigo/:codigo')
  findByCodigo(@Param('codigo') codigo: string) {
    return this.tiposInspecaoService.findByCodigo(codigo);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.tiposInspecaoService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tiposInspecaoService.remove(id);
  }
}
