import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { PlanosDeAcaoService } from './planos-de-acao.service';

@Controller('planos-de-acao')
export class PlanosDeAcaoController {
  constructor(private readonly planosDeAcaoService: PlanosDeAcaoService) {}

  @Post()
  create(@Body() dto: any) {
    return this.planosDeAcaoService.create(dto);
  }

  @Get()
  findAll(
    @Query('inspecaoId') inspecaoId?: string,
    @Query('riscoId') riscoId?: string,
    @Query('naoConformidadeId') naoConformidadeId?: string,
  ) {
    if (inspecaoId) return this.planosDeAcaoService.findByInspecao(inspecaoId);
    if (riscoId) return this.planosDeAcaoService.findByRisco(riscoId);
    if (naoConformidadeId) return this.planosDeAcaoService.findByNaoConformidade(naoConformidadeId);
    return this.planosDeAcaoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.planosDeAcaoService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.planosDeAcaoService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.planosDeAcaoService.remove(id);
  }
}
