import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { TreinamentosService } from './treinamentos.service';

@Controller('treinamentos')
export class TreinamentosController {
  constructor(private readonly treinamentosService: TreinamentosService) {}

  @Post()
  create(@Body() dto: any) {
    return this.treinamentosService.create(dto);
  }

  @Get()
  findAll(
    @Query('empresaId') empresaId?: string,
    @Query('unidadeId') unidadeId?: string,
  ) {
    if (empresaId) return this.treinamentosService.findByEmpresa(empresaId);
    if (unidadeId) return this.treinamentosService.findByUnidade(unidadeId);
    return this.treinamentosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.treinamentosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.treinamentosService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.treinamentosService.remove(id);
  }
}
