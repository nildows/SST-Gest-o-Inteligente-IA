import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Trabalhador } from '@prisma/client';

@Injectable()
export class TrabalhadoresService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Trabalhador, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.trabalhador.create({ data });
  }

  async findAll() {
    return this.prisma.trabalhador.findMany({ include: { setor: true } });
  }

  async findByUnidade(unidadeId: string) {
    return this.prisma.trabalhador.findMany({ where: { unidadeId } });
  }

  async findOne(id: string) {
    return this.prisma.trabalhador.findUnique({ where: { id }, include: { setor: true } });
  }

  async update(id: string, data: Partial<Trabalhador>) {
    return this.prisma.trabalhador.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.trabalhador.delete({ where: { id } });
  }
}
