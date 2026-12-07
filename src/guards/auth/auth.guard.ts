import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

// Guard que avalia se a requisição pode prosseguir até o manipulador de rota
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // TODO: Verificar se o usuário tem autorização para acessar a rota, mesmo que ele esteja autenticado.
    console.log('Passamos pelo Guard');

    // Retorna `false` para negar o acesso e fazer o Nest.js lançar ForbiddenException (403)
    return false;
  }
}
