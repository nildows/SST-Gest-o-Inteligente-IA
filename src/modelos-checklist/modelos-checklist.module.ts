import { Module } from '@nestjs/common';
import { ModelosChecklistService } from './modelos-checklist.service';
import { ModelosChecklistController } from './modelos-checklist.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ModelosChecklistController],
  providers: [ModelosChecklistService],
})
export class ModelosChecklistModule {}
