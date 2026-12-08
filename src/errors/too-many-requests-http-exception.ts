import { HttpException, HttpStatus } from '@nestjs/common';

// Exceção HTTP personalizada com status 429 (Too Many Requests)
export class TooManyRequestsHttpException extends HttpException {
  constructor() {
    super(
      'Quantidades de requisições excedidas para esse end-point',
      HttpStatus.TOO_MANY_REQUESTS,
    );
  }
}
