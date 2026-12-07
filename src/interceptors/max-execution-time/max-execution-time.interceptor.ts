import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, timeout } from 'rxjs';

// Interceptor configurável por parâmetro de tempo limite (padrão: 5000ms)
@Injectable()
export class MaxExecutionTimeInterceptor implements NestInterceptor {
  constructor(private readonly timeout: number = 5000) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Aplica o limite dinâmico configurado na instância do interceptor
    return next.handle().pipe(timeout(this.timeout));
  }
}
