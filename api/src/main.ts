import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { errorInterceptor } from './middleware/errorInterceptor';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });

  // app.useGlobalInterceptors(new errorInterceptor());
  app.enableCors();
  await app.listen(process.env.PORT ?? 3001);
}
void bootstrap(); 