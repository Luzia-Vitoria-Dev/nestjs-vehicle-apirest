import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, timeout } from 'rxjs';

// Responsabilidade única: impor limite de 5000ms (5s) ao fluxo do manipulador
@Injectable()
export class MaxExecutionTimeInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Interrompe o Observable com TimeoutError se não emitir dentro de 5000ms
    return next.handle().pipe(timeout(5000));
  }
}
