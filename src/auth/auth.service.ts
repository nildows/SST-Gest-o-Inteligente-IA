import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usuariosService: UsuariosService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, senha: string) {
    const usuario = await this.usuariosService.findByEmail(email);
    if (!usuario) throw new UnauthorizedException('Usuário não encontrado');
    
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) throw new UnauthorizedException('Senha inválida');

    const { senha: _, ...resultado } = usuario;
    return resultado;
  }

  async login(usuario: any) {
    const payload = { sub: usuario.id, email: usuario.email, perfil: usuario.perfil };
    return {
      access_token: this.jwtService.sign(payload),
      usuario,
    };
  }
}
