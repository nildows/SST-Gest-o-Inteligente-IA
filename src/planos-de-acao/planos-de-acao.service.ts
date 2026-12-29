import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PlanoAcao } from '@prisma/client';

@Injectable()
export class PlanosDeAcaoService {
  constructor(private prisma: PrismaService) {}

  async gerarCodigo() {
    const ultimo = await this.prisma.planoAcao.findFirst({
      orderBy: { createdAt: 'desc' },
    });
    if (!ultimo) return 'PA-0001';
    const numero = parseInt(ultimo.codigo.replace('PA-', '')) + 1;
    return `PA-${String(numero).padStart(4, '0')}`;
  }

  async create(data: Omit<PlanoAcao, 'id' | 'codigo' | 'createdAt' | 'updatedAt'>) {
    const codigo = await this.gerarCodigo();
    return this.prisma.planoAcao.create({
      data: { ...data, codigo },
      include: { responsavel: true, evidencias: true },
    });
  }

  async findAll() {
    return this.prisma.planoAcao.findMany({
      include: { responsavel: true, evidencias: true },
    });
  }

  async findByInspecao(inspecaoId: string) {
    return this.prisma.planoAcao.findMany({ where: { inspecaoId } });
  }

  async findByRisco(riscoId: string) {
    return this.prisma.planoAcao.findMany({ where: { riscoId } });
  }

  async findByNaoConformidade(naoConformidadeId: string) {
    return this.prisma.planoAcao.findMany({ where: { naoConformidadeId } });
  }

  async findOne(id: string) {
    return this.prisma.planoAcao.findUnique({
      where: { id },
      include: {
        inspecao: true,
        risco: true,
        naoConformidade: true,
        responsavel: true,
        evidencias: true,
      },
    });
  }

  async update(id: string, data: Partial<PlanoAcao>) {
    return this.prisma.planoAcao.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.planoAcao.delete({ where: { id } });
  }
}
