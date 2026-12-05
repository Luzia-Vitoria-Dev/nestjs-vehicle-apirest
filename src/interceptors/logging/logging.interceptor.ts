import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap, timeout } from 'rxjs';

// Interceptor que mede o tempo de execução e impõe limite de timeout no fluxo RxJS
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Etapa 1 (antes do manipulador de rota): marca o início da execução
    const now = Date.now();

    // Aplica timeout de 5000ms (5s) ao Observable do handler e encadeia tap() no retorno
    return next
      .handle()
      .pipe(timeout(5000))
      .pipe(
        // Etapa 2 (depois do manipulador de rota): executa apenas se emitir antes do timeout
        tap(() => {
          console.log(
            `Tempo de execução do manipulador de rota ${Date.now() - now}ms`,
          );
        }),
      );
  }
}
