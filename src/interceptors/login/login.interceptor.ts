import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';

// Interceptor que executa lógica antes do manipulador de rota e delega ao RxJS Observable
@Injectable()
export class LoginInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log(
      `Passamos pelo Interceptor (antes de executar o manipulador de rota)`,
    );

    // Invoca o próximo elemento do pipeline (próximo interceptor ou route handler)
    return next.handle();
  }
}
