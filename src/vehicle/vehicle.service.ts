import { Injectable } from '@nestjs/common';
import { FindVehicleDto } from './dto/find-vehicle.dto';

// Marca a classe como um provider gerenciável pelo contêiner de Injeção de Dependência do Nest.js
@Injectable()
export class VehicleService {
  // Encapsula a lógica de listagem/filtro fora do controller e tipa o retorno com Vehicle[]
  findAll(data: FindVehicleDto): Array<Vehicle> {
    console.log('Passamos pelo service: ', data);

    // TODO: Retornar todos os registros de veículos
    return [
      { brand: 'Toyota', model: 'Corolla', vin: '54rg5s' },
      { brand: 'Ford', model: 'Focus', vin: '8srg4g' },
      { brand: 'Honda', model: 'Civic', vin: '4f5dfr' },
    ];
  }
}
