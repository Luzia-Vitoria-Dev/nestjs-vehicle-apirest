import { ForbiddenException, Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

// Middleware de classe que inspeciona a requisição e manipula a resposta em caso de falha
@Injectable()
export class AuthorizationMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Estamos passando pelo AuthorizationMiddleware');

    // Extrai o token após o prefixo "Bearer " no cabeçalho Authorization
    const token = req.headers.authorization?.split(' ')[1];

    // Bloqueia requisições sem token ou com token diferente do esperado
    if (token != 'ygtwgtrg46te4rw6yju6j4') {
      res.setHeader('X-Auth-Attemps-Remaining', 5);
      res.setHeader('Retry-After', 60);
      throw new ForbiddenException();
    }

    // Encaminha o fluxo para o próximo middleware ou para o route handler
    next();
  }
}
