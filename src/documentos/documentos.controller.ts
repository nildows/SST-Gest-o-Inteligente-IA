import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { DocumentosService } from './documentos.service';

@Controller('documentos')
export class DocumentosController {
  constructor(private readonly documentosService: DocumentosService) {}

  @Post()
  create(@Body() dto: any) {
    return this.documentosService.create(dto);
  }

  @Get()
  findAll(
    @Query('empresaId') empresaId?: string,
    @Query('unidadeId') unidadeId?: string,
  ) {
    if (empresaId) return this.documentosService.findByEmpresa(empresaId);
    if (unidadeId) return this.documentosService.findByUnidade(unidadeId);
    return this.documentosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.documentosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.documentosService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.documentosService.remove(id);
  }
}
