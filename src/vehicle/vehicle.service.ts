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

  // Lança Error genérico no passo 1 (com RecordNotFoundError comentado para teste)
  replace(id: number) {
    // 1 - Verificar se o item a ser substituído existe
    // throw new RecordNotFoundError(id);

    throw new Error(
      `Erro: Item de ID ${id} não foi localizado no banco de dados`,
    );

    // 2 - Inserir o novo item no banco de dados

    // 3 - Inativar o item antigo no banco de dados

    return { message: `SERVICE: Substituir veículo ID: ${id}` };
  }
}
