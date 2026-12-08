import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

// Guard que lê metadados definidos por decoradores e decide se o acesso é permitido
@Injectable()
export class AuthGuard implements CanActivate {
  // Injeta o Reflector fornecido nativamente pelo Nest.js
  constructor(private reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // TODO: Verificar se o usuário tem autorização para acessar a rota, mesmo que ele esteja autenticado.
    const roles = this.reflector.get<string[]>('roles', context.getHandler());

    console.log('Metadado do contexto de execução: ', roles);
    console.log('Passamos pelo Guard');

    if (roles.includes('guest')) {
      return true;
    }

    // Retorna `false` para negar o acesso e fazer o Nest.js lançar ForbiddenException (403)
    return false;
  }
}
