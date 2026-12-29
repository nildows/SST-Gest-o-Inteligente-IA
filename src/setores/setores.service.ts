import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Setor } from '@prisma/client';

@Injectable()
export class SetoresService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Setor, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.setor.create({ data });
  }

  async findAll() {
    return this.prisma.setor.findMany();
  }

  async findByUnidade(unidadeId: string) {
    return this.prisma.setor.findMany({ where: { unidadeId } });
  }

  async findOne(id: string) {
    return this.prisma.setor.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<Setor>) {
    return this.prisma.setor.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.setor.delete({ where: { id } });
  }
}
