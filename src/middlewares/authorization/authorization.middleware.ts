import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

// Middleware de classe que intercepta a requisição antes do handler do controller
@Injectable()
export class AuthorizationMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Estamos passando pelo AuthorizationMiddleware');

    // Encaminha o fluxo para o próximo middleware ou para o route handler
    next();
  }
}
