import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Relatorio } from '@prisma/client';
import * as PDFDocument from 'pdfkit';
import { createWriteStream } from 'fs';
import { join } from 'path';

@Injectable()
export class RelatoriosService {
  constructor(private prisma: PrismaService) {}

  async gerarCodigo() {
    const ultimo = await this.prisma.relatorio.findFirst({
      orderBy: { createdAt: 'desc' },
    });
    if (!ultimo) return 'REL-0001';
    const numero = parseInt(ultimo.codigo.replace('REL-', '')) + 1;
    return `REL-${String(numero).padStart(4, '0')}`;
  }

  async create(data: Omit<Relatorio, 'id' | 'codigo' | 'createdAt' | 'updatedAt'>) {
    const codigo = await this.gerarCodigo();
    return this.prisma.relatorio.create({
      data: { ...data, codigo },
    });
  }

  async findAll() {
    return this.prisma.relatorio.findMany({
      include: { empresa: true, inspecao: true },
    });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.relatorio.findMany({
      where: { empresaId },
      include: { inspecao: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.relatorio.findUnique({
      where: { id },
      include: { empresa: true, inspecao: true },
    });
  }

  async gerarPDFRelatorioInspecao(inspecaoId: string): Promise<string> {
    const inspecao = await this.prisma.inspecao.findUnique({
      where: { id: inspecaoId },
      include: {
        empresa: true,
        unidade: true,
        setor: true,
        responsavel: true,
        tipoInspecao: true,
        itens: true,
        evidencias: true,
        naoConformidades: true,
      },
    });

    if (!inspecao) throw new Error('Inspeção não encontrada');

    const nomeArquivo = `relatorio-${inspecao.codigo}-${Date.now()}.pdf`;
    const caminho = join(process.cwd(), 'storage', 'relatorios', nomeArquivo);
    const doc = new PDFDocument({ margin: 50 });
    const stream = createWriteStream(caminho);
    doc.pipe(stream);

    // Cabeçalho
    if (inspecao.empresa.logo) {
      try {
        doc.image(inspecao.empresa.logo, 50, 45, { width: 120 });
      } catch (e) {}
    }
    doc.fontSize(16).font('Helvetica-Bold').text('RELATÓRIO DE INSPEÇÃO DE SEGURANÇA', { align: 'center' });
    doc.moveDown(1);

    // Dados da empresa
    doc.fontSize(11).font('Helvetica-Bold').text('EMPRESA:', { continued: true });
    doc.font('Helvetica').text(` ${inspecao.empresa.razaoSocial}`);
    doc.font('Helvetica-Bold').text('CNPJ:', { continued: true });
    doc.font('Helvetica').text(` ${inspecao.empresa.cnpj}`);
    if (inspecao.unidade) {
      doc.font('Helvetica-Bold').text('UNIDADE:', { continued: true });
      doc.font('Helvetica').text(` ${inspecao.unidade.nome}`);
    }
    if (inspecao.setor) {
      doc.font('Helvetica-Bold').text('SETOR:', { continued: true });
      doc.font('Helvetica').text(` ${inspecao.setor.nome}`);
    }
    doc.moveDown(1);

    // Dados da inspeção
    doc.font('Helvetica-Bold').text('CÓDIGO DA INSPEÇÃO:', { continued: true });
    doc.font('Helvetica').text(` ${inspecao.codigo}`);
    doc.font('Helvetica-Bold').text('TIPO DE INSPEÇÃO:', { continued: true });
    doc.font('Helvetica').text(` ${inspecao.tipoInspecao.nome}`);
    doc.font('Helvetica-Bold').text('RESPONSÁVEL:', { continued: true });
    doc.font('Helvetica').text(` ${inspecao.responsavel.nome}`);
    doc.font('Helvetica-Bold').text('DATA:', { continued: true });
    doc.font('Helvetica').text(` ${inspecao.dataInspecao.toLocaleDateString('pt-BR')}`);
    doc.moveDown(2);

    // Itens do checklist
    doc.fontSize(12).font('Helvetica-Bold').text('ITENS DA INSPEÇÃO');
    doc.moveDown(0.5);
    inspecao.itens.forEach((item, index) => {
      doc.fontSize(9).font('Helvetica-Bold').text(`${index + 1}. ${item.pergunta}`);
      doc.font('Helvetica').text(`Resposta: ${item.resposta || 'Não respondida'}`);
      if (item.observacao) doc.font('Helvetica').text(`Observação: ${item.observacao}`);
      doc.moveDown(0.5);
    });
    doc.moveDown(1);

    // Não conformidades
    if (inspecao.naoConformidades.length > 0) {
      doc.fontSize(12).font('Helvetica-Bold').text('NÃO CONFORMIDADES IDENTIFICADAS');
      doc.moveDown(0.5);
      inspecao.naoConformidades.forEach((nc, index) => {
        doc.fontSize(9).font('Helvetica-Bold').text(`${index + 1}. ${nc.descricao}`);
        doc.font('Helvetica').text(`Gravidade: ${nc.gravidade}`);
        if (nc.criterio) doc.font('Helvetica').text(`Critério: ${nc.criterio}`);
        doc.moveDown(0.5);
      });
    }

    doc.end();

    await new Promise((resolve) => stream.on('finish', resolve));

    // Salva o registro do relatório no banco
    await this.create({
      empresaId: inspecao.empresaId,
      inspecaoId: inspecao.id,
      caminhoArquivo: caminho,
      nomeArquivo,
      tipo: 'INSPECAO',
    });

    return caminho;
  }
}
