import { Module } from '@nestjs/common';
import { NaoConformidadesService } from './nao-conformidades.service';
import { NaoConformidadesController } from './nao-conformidades.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [NaoConformidadesController],
  providers: [NaoConformidadesService],
})
export class NaoConformidadesModule {}
