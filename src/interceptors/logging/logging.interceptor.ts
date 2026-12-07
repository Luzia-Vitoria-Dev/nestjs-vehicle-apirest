import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { map, Observable, tap, timeout } from 'rxjs';

// Interceptor que acessa o contexto HTTP, filtra campos da resposta e ajusta cabeçalhos
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Alterna o ExecutionContext genérico para o contexto HTTP (Request / Response)
    const httpContext = context.switchToHttp();

    // Obtém o objeto de requisição do Express e inspeciona os cabeçalhos recebidos
    const req: Request = httpContext.getRequest();

    console.log('Cabeçalhos da requisição: ', req.headers);

    // Etapa 1 (antes do manipulador de rota): marca o início da execução
    const now = Date.now();

    // Aplica timeout de 5000ms (5s), remove o campo `vin` de cada Vehicle no map() e registra no tap()
    return next
      .handle()
      .pipe(timeout(5000))
      .pipe(
        map((data: Vehicle[]) => {
          console.log('Dados recebidos do manipulador de rota: ', data);

          // Remove `vin` de cada objeto antes de enviar a resposta ao cliente
          const filteredData = data.map((item: Vehicle) => {
            delete item.vin;
            return item;
          });

          return filteredData;
        }),
      )
      .pipe(
        // Etapa 2 (depois do manipulador de rota): manipula Response e mede o tempo total
        tap(() => {
          const res: Response = httpContext.getResponse();
          res.removeHeader('X-Powered-By');
          console.log('Cabeçalhos da resposta', res.getHeaders());

          console.log(
            `Tempo de execução do manipulador de rota ${Date.now() - now}ms`,
          );
        }),
      );
  }
}
