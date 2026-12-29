import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { RiscosService } from './riscos.service';

@Controller('riscos')
export class RiscosController {
  constructor(private readonly riscosService: RiscosService) {}

  @Post()
  create(@Body() dto: any) {
    return this.riscosService.create(dto);
  }

  @Get()
  findAll(
    @Query('empresaId') empresaId?: string,
    @Query('unidadeId') unidadeId?: string,
    @Query('setorId') setorId?: string,
  ) {
    if (empresaId) return this.riscosService.findByEmpresa(empresaId);
    if (unidadeId) return this.riscosService.findByUnidade(unidadeId);
    if (setorId) return this.riscosService.findBySetor(setorId);
    return this.riscosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.riscosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.riscosService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.riscosService.remove(id);
  }
}
