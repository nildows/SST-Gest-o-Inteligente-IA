import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Documento } from '@prisma/client';

@Injectable()
export class DocumentosService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Documento, 'id' | 'createdAt' | 'updatedAt'>) {
    return this.prisma.documento.create({
      data,
      include: { empresa: true, unidade: true },
    });
  }

  async findAll() {
    return this.prisma.documento.findMany({
      include: { empresa: true, unidade: true },
    });
  }

  async findByEmpresa(empresaId: string) {
    return this.prisma.documento.findMany({ where: { empresaId } });
  }

  async findByUnidade(unidadeId: string) {
    return this.prisma.documento.findMany({ where: { unidadeId } });
  }

  async findOne(id: string) {
    return this.prisma.documento.findUnique({
      where: { id },
      include: { empresa: true, unidade: true, evidencias: true },
    });
  }

  async update(id: string, data: Partial<Documento>) {
    return this.prisma.documento.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.documento.delete({ where: { id } });
  }
}
