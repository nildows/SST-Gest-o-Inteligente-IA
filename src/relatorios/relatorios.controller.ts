import { Controller, Get, Post, Body, Param, Query, Res } from '@nestjs/common';
import { RelatoriosService } from './relatorios.service';
import { Response } from 'express';

@Controller('relatorios')
export class RelatoriosController {
  constructor(private readonly relatoriosService: RelatoriosService) {}

  @Get()
  findAll(@Query('empresaId') empresaId?: string) {
    if (empresaId) return this.relatoriosService.findByEmpresa(empresaId);
    return this.relatoriosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.relatoriosService.findOne(id);
  }

  @Post('gerar-pdf-inspecao')
  async gerarPDF(@Body() dto: { inspecaoId: string }, @Res() res: Response) {
    const caminho = await this.relatoriosService.gerarPDFRelatorioInspecao(dto.inspecaoId);
    return res.download(caminho);
  }
}
