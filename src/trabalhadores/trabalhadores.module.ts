import { Module } from '@nestjs/common';
import { TrabalhadoresService } from './trabalhadores.service';
import { TrabalhadoresController } from './trabalhadores.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TrabalhadoresController],
  providers: [TrabalhadoresService],
})
export class TrabalhadoresModule {}
