import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ModeloChecklist } from '@prisma/client';

@Injectable()
export class ModelosChecklistService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<ModeloChecklist, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.modeloChecklist.create({
      data,
      include: { itens: true },
    });
  }

  async findAll() {
    return this.prisma.modeloChecklist.findMany({ include: { itens: true } });
  }

  async findOne(id: string) {
    return this.prisma.modeloChecklist.findUnique({
      where: { id },
      include: { itens: true },
    });
  }

  async update(id: string, data: Partial<ModeloChecklist>) {
    return this.prisma.modeloChecklist.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.modeloChecklist.delete({ where: { id } });
  }
}
