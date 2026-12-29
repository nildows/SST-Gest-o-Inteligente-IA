import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NrService } from './nr.service';

@Controller('nr')
export class NrController {
  constructor(private readonly nrService: NrService) {}

  @Post()
  create(@Body() dto: any) {
    return this.nrService.create(dto);
  }

  @Get()
  findAll() {
    return this.nrService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nrService.findOne(id);
  }

  @Get('numero/:numero')
  findByNumero(@Param('numero') numero: string) {
    return this.nrService.findByNumero(numero);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.nrService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nrService.remove(id);
  }
}
