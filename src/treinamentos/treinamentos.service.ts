import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Treinamento } from '@prisma/client';

@Injectable()
export class TreinamentosService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Treinamento, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.treinamento.create({
      data,
      include: { realizacoes: true },
    });
  }

  async findAll() {
    return this.prisma.treinamento.findMany({
      include: { realizacoes: true },
    });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.treinamento.findMany({ where: { empresaId } });
  }

  async findByUnidade(unidadeId: string) {
    return this.prisma.treinamento.findMany({ where: { unidadeId } });
  }

  async findOne(id: string) {
    return this.prisma.treinamento.findUnique({
      where: { id },
      include: { realizacoes: true },
    });
  }

  async update(id: string, data: Partial<Treinamento>) {
    return this.prisma.treinamento.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.treinamento.delete({ where: { id } });
  }
}
