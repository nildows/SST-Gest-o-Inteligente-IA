import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ModelosChecklistService } from './modelos-checklist.service';

@Controller('modelos-checklist')
export class ModelosChecklistController {
  constructor(private readonly modelosChecklistService: ModelosChecklistService) {}

  @Post()
  create(@Body() dto: any) {
    return this.modelosChecklistService.create(dto);
  }

  @Get()
  findAll() {
    return this.modelosChecklistService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.modelosChecklistService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.modelosChecklistService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.modelosChecklistService.remove(id);
  }
}
