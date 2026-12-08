import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module';
import envConfig from './shared/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.enableCors();
  // Gọi onModuleDestroy (vd: PrismaService ngắt kết nối DB) khi tắt app bằng Ctrl+C
  app.enableShutdownHooks();

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Boarding House API')
    .setDescription('API quản lý nhà trọ')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(envConfig.PORT);
}
void bootstrap();
