import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { AcidentesService } from './acidentes.service';

@Controller('acidentes')
export class AcidentesController {
  constructor(private readonly acidentesService: AcidentesService) {}

  @Post()
  create(@Body() dto: any) {
    return this.acidentesService.create(dto);
  }

  @Get()
  findAll(
    @Query('empresaId') empresaId?: string,
    @Query('unidadeId') unidadeId?: string,
  ) {
    if (empresaId) return this.acidentesService.findByEmpresa(empresaId);
    if (unidadeId) return this.acidentesService.findByUnidade(unidadeId);
    return this.acidentesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.acidentesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.acidentesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.acidentesService.remove(id);
  }
}
