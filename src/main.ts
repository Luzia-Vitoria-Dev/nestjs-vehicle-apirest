import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './interceptors/logging/logging.interceptor';
import { MaxExecutionTimeInterceptor } from './interceptors/max-execution-time/max-execution-time.interceptor';
import { ResponseUnsafeHeadersRemoverInterceptor } from './interceptors/response-unsafe-headers-remover/response-unsafe-headers-remover.interceptor';
import { AuthGuard } from './guards/auth/auth.guard';
import { ErrorDetailFilter } from './filters/error-detail/error-detail.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Solicita ao injector do Nest.js a instância de AuthGuard (com Reflector já injetado)
  app.useGlobalGuards(app.get(AuthGuard));

  // Registra globalmente os interceptores e configura limite de 10000ms (10s) no timeout
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new MaxExecutionTimeInterceptor(10000),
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

  // Registra ErrorDetailFilter globalmente para formatar HttpException em toda a API
  app.useGlobalFilters(new ErrorDetailFilter(true));

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
