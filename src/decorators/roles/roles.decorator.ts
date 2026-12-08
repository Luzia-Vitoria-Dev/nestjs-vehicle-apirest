import { SetMetadata } from '@nestjs/common';

// Decorador de função que anexa a chave `'roles'` e os argumentos passados ao handler
export const Roles = (...args: string[]) => {
  // Executado na avaliação do decorador em tempo de definição da classe/método
  console.log('Passamos pelo decorador personalizado.');

  return SetMetadata('roles', args);
};
