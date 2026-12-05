import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

// Interceptor que captura o instante inicial antes do handler e mede o tempo no retorno
@Injectable()
export class LoginInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Etapa 1 (antes do manipulador de rota): marca o início da execução
    const now = Date.now();

    // Invoca o próximo elemento do pipeline e intercepta o fluxo de saída com tap()
    return next.handle().pipe(
      // Etapa 2 (depois do manipulador de rota): executa efeito colateral sem alterar o valor emitido
      tap(() => {
        console.log(
          `Tempo de execução do manipulador de rota ${Date.now() - now}ms`,
        );
      }),
    );
  }
}
