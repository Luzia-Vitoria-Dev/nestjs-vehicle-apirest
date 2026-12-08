import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Request, Response } from 'express';

// @Catch(HttpException) restringe o filtro a exceções que estendem HttpException
@Catch(HttpException)
export class ErrorDetailFilter<T> implements ExceptionFilter {
  // Permite habilitar ou ocultar o stack trace conforme o ambiente/instância
  constructor(private readonly showStack: boolean = false) {}

  catch(exception: T, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const request = context.getRequest<Request>();
    const response = context.getResponse<Response>();

    if (exception instanceof HttpException) {
      response.status(exception.getStatus()).json({
        statusCode: exception.getStatus(),
        messagem: exception.message,
        errorType: exception.name,
        timestamp: new Date().toISOString(),
        path: request.url,
        stack: this.showStack ? exception.stack : '',
      });
    } else {
      throw new InternalServerErrorException();
    }
  }
}
