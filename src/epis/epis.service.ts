import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EPI } from '@prisma/client';

@Injectable()
export class EpisService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<EPI, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.ePI.create({
      data,
      include: { entregas: true },
    });
  }

  async findAll() {
    return this.prisma.ePI.findMany({
      include: { entregas: true },
    });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.ePI.findMany({ where: { empresaId } });
  }

  async findByUnidade(unidadeId: string) {
    return this.prisma.ePI.findMany({ where: { unidadeId } });
  }

  async findOne(id: string) {
    return this.prisma.ePI.findUnique({
      where: { id },
      include: { entregas: true },
    });
  }

  async update(id: string, data: Partial<EPI>) {
    return this.prisma.ePI.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.ePI.delete({ where: { id } });
  }
}
