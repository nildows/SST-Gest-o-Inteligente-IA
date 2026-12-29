import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NR } from '@prisma/client';

@Injectable()
export class NrService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<NR, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.nR.create({ data });
  }

  async findAll() {
    return this.prisma.nR.findMany();
  }

  async findOne(id: string) {
    return this.prisma.nR.findUnique({ where: { id } });
  }

  async findByNumero(numero: string) {
    return this.prisma.nR.findUnique({ where: { numero } });
  }

  async update(id: string, data: Partial<NR>) {
    return this.prisma.nR.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.nR.delete({ where: { id } });
  }
}
