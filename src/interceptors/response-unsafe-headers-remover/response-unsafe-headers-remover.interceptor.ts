import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Response } from 'express';
import { Observable, tap } from 'rxjs';

// Responsabilidade única: remover cabeçalhos HTTP indesejados/inseguros da resposta
@Injectable()
export class ResponseUnsafeHeadersRemoverInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Acessa o contexto HTTP para obter o objeto Response do Express
    const httpContext = context.switchToHttp();

    // Executa após o manipulador de rota para remover X-Powered-By antes do envio
    return next.handle().pipe(
      tap(() => {
        const res: Response = httpContext.getResponse();
        res.removeHeader('X-Powered-By');
      }),
    );
  }
}
