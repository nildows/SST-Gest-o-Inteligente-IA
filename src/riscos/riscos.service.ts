import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Risco } from '@prisma/client';

@Injectable()
export class RiscosService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Risco, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.risco.create({
      data,
      include: { empresa: true, unidade: true, setor: true, responsavel: true },
    });
  }

  async findAll() {
    return this.prisma.risco.findMany({
      include: { empresa: true, unidade: true, setor: true, responsavel: true },
    });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.risco.findMany({
      where: { empresaId },
      include: { unidade: true, setor: true },
    });
  }

  async findByUnidade(unidadeId: string) {
    return this.prisma.risco.findMany({
      where: { unidadeId },
      include: { setor: true },
    });
  }

  async findBySetor(setorId: string) {
    return this.prisma.risco.findMany({ where: { setorId } });
  }

  async findOne(id: string) {
    return this.prisma.risco.findUnique({
      where: { id },
      include: {
        empresa: true,
        unidade: true,
        setor: true,
        responsavel: true,
        evidencias: true,
        planoAcoes: true,
      },
    });
  }

  async update(id: string, data: Partial<Risco>) {
    return this.prisma.risco.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.risco.delete({ where: { id } });
  }
}
