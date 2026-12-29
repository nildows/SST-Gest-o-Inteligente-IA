import { Module } from '@nestjs/common';
import { NrService } from './nr.service';
import { NrController } from './nr.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [NrController],
  providers: [NrService],
})
export class NrModule {}
