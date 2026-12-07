import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

// Interceptor configurável com a lista de chaves a remover de cada Vehicle
@Injectable()
export class ResponseDataFilterInterceptor implements NestInterceptor {
  constructor(private readonly dataFilter: string[] = []) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Filtra dinamicamente os campos especificados em `this.dataFilter` em cada item
    return next.handle().pipe(
      map((data: Vehicle[]) => {
        console.log(this.dataFilter, data);

        const filteredData = data.map((item: Vehicle) => {
          this.dataFilter.map((value) => {
            delete item[value as keyof Vehicle];
          });
          return item;
        });

        return filteredData;
      }),
    );
  }
}
