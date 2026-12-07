import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './interceptors/logging/logging.interceptor';
import { MaxExecutionTimeInterceptor } from './interceptors/max-execution-time/max-execution-time.interceptor';
import { ResponseUnsafeHeadersRemoverInterceptor } from './interceptors/response-unsafe-headers-remover/response-unsafe-headers-remover.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Registra globalmente os interceptores transversais de logging, timeout e headers
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new MaxExecutionTimeInterceptor(),
    new ResponseUnsafeHeadersRemoverInterceptor(),
  );

  // Registra o ValidationPipe globalmente para toda a aplicação Nest.js
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
