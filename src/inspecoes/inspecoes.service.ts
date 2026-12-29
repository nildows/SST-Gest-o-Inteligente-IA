import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Inspecao } from '@prisma/client';

@Injectable()
export class InspecoesService {
  constructor(private prisma: PrismaService) {}

  async gerarCodigo() {
    const ultimo = await this.prisma.inspecao.findFirst({
      orderBy: { createdAt: 'desc' },
    });
    if (!ultimo) return 'INS-0001';
    const numero = parseInt(ultimo.codigo.replace('INS-', '')) + 1;
    return `INS-${String(numero).padStart(4, '0')}`;
  }

  async create(data: Omit<Inspecao, 'id' | 'codigo' | 'createdAt' | 'updatedAt'>) {
    const codigo = await this.gerarCodigo();
    return this.prisma.inspecao.create({
      data: { ...data, codigo },
      include: { itens: true, evidencias: true },
    });
  }

  async findAll() {
    return this.prisma.inspecao.findMany({
      include: { tipoInspecao: true, responsavel: true },
    });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.inspecao.findMany({
      where: { empresaId },
      include: { tipoInspecao: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.inspecao.findUnique({
      where: { id },
      include: {
        tipoInspecao: true,
        responsavel: true,
        itens: true,
        evidencias: true,
        naoConformidades: true,
      },
    });
  }

  async update(id: string, data: Partial<Inspecao>) {
    return this.prisma.inspecao.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.inspecao.delete({ where: { id } });
  }
}
