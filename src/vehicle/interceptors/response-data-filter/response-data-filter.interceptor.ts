import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

// Responsabilidade única: sanitizar/filtrar campos internos (vin) de Vehicle[]
@Injectable()
export class ResponseDataFilterInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Transforma o array retornado pelo handler removendo `vin` de cada Vehicle
    return next.handle().pipe(
      map((data: Vehicle[]) => {
        console.log('Dados recebidos do manipulador de rota: ', data);

        const filteredData = data.map((item: Vehicle) => {
          delete item.vin;
          return item;
        });

        return filteredData;
      }),
    );
  }
}
