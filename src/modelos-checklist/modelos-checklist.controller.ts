import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { InspecoesService } from './inspecoes.service';

@Controller('inspecoes')
export class InspecoesController {
  constructor(private readonly inspecoesService: InspecoesService) {}

  @Post()
  create(@Body() dto: any) {
    return this.inspecoesService.create(dto);
  }

  @Get()
  findAll(@Query('empresaId') empresaId?: string) {
    if (empresaId) return this.inspecoesService.findByEmpresa(empresaId);
    return this.inspecoesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inspecoesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.inspecoesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inspecoesService.remove(id);
  }
}
