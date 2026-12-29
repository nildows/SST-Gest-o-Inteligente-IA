import { Module } from '@nestjs/common';
import { EpisService } from './epis.service';
import { EpisController } from './epis.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [EpisController],
  providers: [EpisService],
})
export class EpisModule {}
