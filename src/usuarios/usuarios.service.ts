import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Usuario } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) {}

  async create(data: Omit<Usuario, 'id' | 'createdAt' | 'updatedAt'>) {
    const senhaHash = await bcrypt.hash(data.senha, 10);
    return this.prisma.usuario.create({
      data: { ...data, senha: senhaHash },
    });
  }

  async findAll() {
    return this.prisma.usuario.findMany({ select: { id: true, nome: true, email: true, perfil: true, ativo: true } });
  }

  async findOne(id: string) {
    return this.prisma.usuario.findUnique({ where: { id } });
  }

  async findByEmail(email: string) {
    return this.prisma.usuario.findUnique({ where: { email } });
  }

  async update(id: string, data: Partial<Usuario>) {
    if (data.senha) {
      data.senha = await bcrypt.hash(data.senha, 10);
    }
    return this.prisma.usuario.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.usuario.delete({ where: { id } });
  }
}
