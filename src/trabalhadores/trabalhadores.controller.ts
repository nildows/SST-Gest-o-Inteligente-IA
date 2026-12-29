import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { TrabalhadoresService } from './trabalhadores.service';

@Controller('trabalhadores')
export class TrabalhadoresController {
  constructor(private readonly trabalhadoresService: TrabalhadoresService) {}

  @Post()
  create(@Body() createTrabalhadorDto: any) {
    return this.trabalhadoresService.create(createTrabalhadorDto);
  }

  @Get()
  findAll(@Query('unidadeId') unidadeId?: string) {
    if (unidadeId) return this.trabalhadoresService.findByUnidade(unidadeId);
    return this.trabalhadoresService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.trabalhadoresService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTrabalhadorDto: any) {
    return this.trabalhadoresService.update(id, updateTrabalhadorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.trabalhadoresService.remove(id);
  }
}
