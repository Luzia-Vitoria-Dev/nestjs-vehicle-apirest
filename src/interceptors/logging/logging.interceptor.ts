import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

// Responsabilidade única: registrar o tempo total de execução do manipulador de rota
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();

    // Mede e imprime a duração após a emissão do Observable do manipulador
    return next.handle().pipe(
      tap(() => {
        console.log(
          `Tempo de execução do manipulador de rota ${Date.now() - now}ms`,
        );
      }),
    );
  }
}
