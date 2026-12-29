import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { EpisService } from './epis.service';

@Controller('epis')
export class EpisController {
  constructor(private readonly episService: EpisService) {}

  @Post()
  create(@Body() dto: any) {
    return this.episService.create(dto);
  }

  @Get()
  findAll(
    @Query('empresaId') empresaId?: string,
    @Query('unidadeId') unidadeId?: string,
  ) {
    if (empresaId) return this.episService.findByEmpresa(empresaId);
    if (unidadeId) return this.episService.findByUnidade(unidadeId);
    return this.episService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.episService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.episService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.episService.remove(id);
  }
}
