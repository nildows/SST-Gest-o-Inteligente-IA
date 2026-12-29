import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NaoConformidade } from '@prisma/client';

@Injectable()
export class NaoConformidadesService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<NaoConformidade, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.naoConformidade.create({
      data,
      include: { inspecao: true, responsavel: true },
    });
  }

  async findAll() {
    return this.prisma.naoConformidade.findMany({
      include: { inspecao: true, responsavel: true },
    });
  }

  async findByInspecao(inspecaoId: string) {
    return this.prisma.naoConformidade.findMany({ where: { inspecaoId } });
  }

  async findOne(id: string) {
    return this.prisma.naoConformidade.findUnique({
      where: { id },
      include: { inspecao: true, responsavel: true, planoAcoes: true },
    });
  }

  async update(id: string, data: Partial<NaoConformidade>) {
    return this.prisma.naoConformidade.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.naoConformidade.delete({ where: { id } });
  }
}
