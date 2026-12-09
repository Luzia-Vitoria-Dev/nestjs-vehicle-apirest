import { SetMetadata } from '@nestjs/common';
import { UserRole } from 'src/common/enums/user-role.enum';

// Decorador de função restrito a valores válidos do enum UserRole
export const Roles = (...args: UserRole[]) => {
  // Executado na avaliação do decorador em tempo de definição da classe/método
  console.log('Passamos pelo decorador personalizado.');

  return SetMetadata('roles', args);
};
