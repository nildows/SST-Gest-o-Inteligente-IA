import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { EmpresasModule } from './empresas/empresas.module';
import { UnidadesModule } from './unidades/unidades.module';
import { SetoresModule } from './setores/setores.module';
import { TrabalhadoresModule } from './trabalhadores/trabalhadores.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { TiposInspecaoModule } from './tipos-inspecao/tipos-inspecao.module';
import { ModelosChecklistModule } from './modelos-checklist/modelos-checklist.module';
import { InspecoesModule } from './inspecoes/inspecoes.module';
import { EvidenciasModule } from './evidencias/evidencias.module';
import { RelatoriosModule } from './relatorios/relatorios.module';
import { RiscosModule } from './riscos/riscos.module';
import { NaoConformidadesModule } from './nao-conformidades/nao-conformidades.module';
import { PlanosDeAcaoModule } from './planos-de-acao/planos-de-acao.module';
import { AcidentesModule } from './acidentes/acidentes.module';
import { EpisModule } from './epis/epis.module';
import { TreinamentosModule } from './treinamentos/treinamentos.module';
import { DocumentosModule } from './documentos/documentos.module';
import { NrModule } from './nr/nr.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    EmpresasModule,
    UnidadesModule,
    SetoresModule,
    TrabalhadoresModule,
    UsuariosModule,
    TiposInspecaoModule,
    ModelosChecklistModule,
    InspecoesModule,
    EvidenciasModule,
    RelatoriosModule,
    RiscosModule,
    NaoConformidadesModule,
    PlanosDeAcaoModule,
    AcidentesModule,
    EpisModule,
    TreinamentosModule,
    DocumentosModule,
    NrModule,
  ],
})
export class AppModule {}
