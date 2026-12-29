import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Empresa } from '@prisma/client';

@Injectable()
export class EmpresasService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Empresa, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.empresa.create({ data });
  }

  async findAll() {
    return this.prisma.empresa.findMany();
  }

  async findOne(id: string) {
    return this.prisma.empresa.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<Empresa>) {
    return this.prisma.empresa.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.empresa.delete({ where: { id } });
  }
}
