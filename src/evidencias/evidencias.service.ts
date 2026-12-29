import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Evidencia } from '@prisma/client';

@Injectable()
export class EvidenciasService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Evidencia, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.evidencia.create({ data });
  }

  async findAll() {
    return this.prisma.evidencia.findMany();
  }

  async findByInspecao(inspecaoId: string) {
    return this.prisma.evidencia.findMany({ where: { inspecaoId } });
  }

  async findOne(id: string) {
    return this.prisma.evidencia.findUnique({ where: { id } });
  }

  async remove(id: string) {
    return this.prisma.evidencia.delete({ where: { id } });
  }
}
