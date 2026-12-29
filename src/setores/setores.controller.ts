import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { SetoresService } from './setores.service';

@Controller('setores')
export class SetoresController {
  constructor(private readonly setoresService: SetoresService) {}

  @Post()
  create(@Body() createSetorDto: any) {
    return this.setoresService.create(createSetorDto);
  }

  @Get()
  findAll(@Query('unidadeId') unidadeId?: string) {
    if (unidadeId) return this.setoresService.findByUnidade(unidadeId);
    return this.setoresService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.setoresService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSetorDto: any) {
    return this.setoresService.update(id, updateSetorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.setoresService.remove(id);
  }
}
