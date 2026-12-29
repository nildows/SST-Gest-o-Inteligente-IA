import { Module } from '@nestjs/common';
import { RiscosService } from './riscos.service';
import { RiscosController } from './riscos.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [RiscosController],
  providers: [RiscosService],
})
export class RiscosModule {}
