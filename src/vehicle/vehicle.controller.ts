import { Controller, Delete, Get, Patch, Post, Put } from '@nestjs/common';

@Controller('api/v1/vehicle')
export class VehicleController {
  @Get()
  findAll() {
    // TODO: Retornar todos os registros de veículos
    return [{ brand: 'Toyota' }, { brand: 'Ford' }];
  }

  @Get(':id')
  findOne() {
    // TODO: Recuperar um veículo por id
    return { message: 'Retorna um veículo por id.' };
  }

  @Post()
  save() {
    // TODO: Registrar um veículo
    return { message: 'Registra um veículo.' };
  }

  @Patch(':id')
  update() {
    // TODO: Atualizar de um veículo (parcial)
    return { message: 'Atualiza parte de um veículo.' };
  }

  @Put(':id')
  replace() {
    // TODO: Atualizar todos os dados de um veículo (substituir)
    return { message: 'Atualiza todos os dados de um veículo' };
  }

  @Delete(':id')
  delete() {
    // TODO: Remover um veículo
    return { message: 'Remove um veículo.' };
  }
}
