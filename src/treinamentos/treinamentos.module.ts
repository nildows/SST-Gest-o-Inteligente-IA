import { Module } from '@nestjs/common';
import { TreinamentosService } from './treinamentos.service';
import { TreinamentosController } from './treinamentos.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TreinamentosController],
  providers: [TreinamentosService],
})
export class TreinamentosModule {}
