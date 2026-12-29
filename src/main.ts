import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilita CORS para o frontend
  app.enableCors();
  
  await app.listen(3000);
  console.log('🚀 Servidor SST GESTÃO INTELIGENTE IA rodando na porta 3000');
}

bootstrap();
