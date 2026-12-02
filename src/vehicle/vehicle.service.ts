import { Injectable } from '@nestjs/common';
import { FindVehicleDto } from './dto/find-vehicle.dto';

// Marca a classe como um provider gerenciável pelo contêiner de Injeção de Dependência do Nest.js
@Injectable()
export class VehicleService {
  // Encapsula a lógica de listagem/filtro fora do controller
  findAll(data: FindVehicleDto) {
    console.log('Dados recebidos no service: ', data);

    // TODO: Retornar todos os registros de veículos
    return [{ brand: 'Toyota' }, { brand: 'Ford' }, { brand: 'Honda' }];
  }
}
