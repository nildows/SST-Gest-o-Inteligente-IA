import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Unidade } from '@prisma/client';

@Injectable()
export class UnidadesService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Unidade, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.unidade.create({ data });
  }

  async findAll() {
    return this.prisma.unidade.findMany({ include: { empresa: true } });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.unidade.findMany({ where: { empresaId } });
  }

  async findOne(id: string) {
    return this.prisma.unidade.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<Unidade>) {
    return this.prisma.unidade.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.unidade.delete({ where: { id } });
  }
}
