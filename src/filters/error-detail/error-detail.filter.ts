import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

// @Catch() sem argumentos captura qualquer exceção no escopo onde o filtro é aplicado
@Catch()
export class ErrorDetailFilter<T> implements ExceptionFilter {
  catch(exception: T, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const request = context.getRequest<Request>();
    const response = context.getResponse<Response>();

    response.status(HttpStatus.OK).json({
      test: 'Passamos pelo filtro Error Detail',
    });
  }
}
