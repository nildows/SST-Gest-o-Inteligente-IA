import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Acidente } from '@prisma/client';

@Injectable()
export class AcidentesService {
  constructor(private prisma: PrismaService) {}

  async gerarCodigo() {
    const ultimo = await this.prisma.acidente.findFirst({
      orderBy: { createdAt: 'desc' },
    });
    if (!ultimo) return 'ACD-0001';
    const numero = parseInt(ultimo.codigo.replace('ACD-', '')) + 1;
    return `ACD-${String(numero).padStart(4, '0')}`;
  }

  async create(data: Omit<Acidente, 'id' | 'codigo' | 'createdAt' | 'updatedAt'>) {
    const codigo = await this.gerarCodigo();
    return this.prisma.acidente.create({
      data: { ...data, codigo },
      include: { vitimas: true, evidencias: true },
    });
  }

  async findAll() {
    return this.prisma.acidente.findMany({
      include: { vitimas: true, evidencias: true },
    });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.acidente.findMany({
      where: { empresaId },
      include: { vitimas: true },
    });
  }

  async findByUnidade(unidadeId: string) {
    return this.prisma.acidente.findMany({
      where: { unidadeId },
      include: { vitimas: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.acidente.findUnique({
      where: { id },
      include: {
        vitimas: true,
        evidencias: true,
        planoAcoes: true,
      },
    });
  }

  async update(id: string, data: Partial<Acidente>) {
    return this.prisma.acidente.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.acidente.delete({ where: { id } });
  }
}
