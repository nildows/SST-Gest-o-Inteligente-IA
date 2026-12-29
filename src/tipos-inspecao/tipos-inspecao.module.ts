import { Module } from '@nestjs/common';
import { TiposInspecaoService } from './tipos-inspecao.service';
import { TiposInspecaoController } from './tipos-inspecao.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TiposInspecaoController],
  providers: [TiposInspecaoService],
})
export class TiposInspecaoModule {}
