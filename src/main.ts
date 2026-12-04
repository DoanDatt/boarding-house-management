import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import envConfig from './shared/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  await app.listen(envConfig.PORT);
}
void bootstrap();
