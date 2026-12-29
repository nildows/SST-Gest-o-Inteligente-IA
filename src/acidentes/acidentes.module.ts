import { Module } from '@nestjs/common';
import { AcidentesService } from './acidentes.service';
import { AcidentesController } from './acidentes.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [AcidentesController],
  providers: [AcidentesService],
})
export class AcidentesModule {}
