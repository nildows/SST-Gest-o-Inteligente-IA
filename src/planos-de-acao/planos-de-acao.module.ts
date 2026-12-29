import { Module } from '@nestjs/common';
import { PlanosDeAcaoService } from './planos-de-acao.service';
import { PlanosDeAcaoController } from './planos-de-acao.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PlanosDeAcaoController],
  providers: [PlanosDeAcaoService],
})
export class PlanosDeAcaoModule {}
