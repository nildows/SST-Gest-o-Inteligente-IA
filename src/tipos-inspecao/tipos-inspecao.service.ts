import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TipoInspecao } from '@prisma/client';

@Injectable()
export class TiposInspecaoService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<TipoInspecao, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.tipoInspecao.create({ data });
  }

  async findAll() {
    return this.prisma.tipoInspecao.findMany();
  }

  async findOne(id: string) {
    return this.prisma.tipoInspecao.findUnique({ where: { id } });
  }

  async findByCodigo(codigo: string) {
    return this.prisma.tipoInspecao.findUnique({ where: { codigo } });
  }

  async update(id: string, data: Partial<TipoInspecao>) {
    return this.prisma.tipoInspecao.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.tipoInspecao.delete({ where: { id } });
  }
}
