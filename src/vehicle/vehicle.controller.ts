import {
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';

@Controller('api/v1/vehicle')
export class VehicleController {
  @Get()
  findAll(
    @Query('seats') seats: string,
    @Query('uppercase') uppercase: string,
    @Query('brand') brand: string,
    @Query('doors') doors: string,
  ) {
    console.log('SEATS: ', seats);
    console.log('UPPERCASE: ', uppercase);
    console.log('BRAND: ', brand);
    console.log('DOORS: ', doors);

    // TODO: Retornar todos os registros de veículos
    return [{ brand: 'Toyota' }, { brand: 'Ford' }];
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    console.log('ID: ', id);

    // TODO: Recuperar um veículo por id
    return { message: 'Retorna um veículo por id.' };
  }

  @Get(':brand/:doors/seats/:seats')
  find(
    @Param('brand') brand: string,
    @Param('doors') doors: string,
    @Param('seats') seats: string,
  ) {
    console.log('BRAND: ', brand);
    console.log('DOORS: ', doors);
    console.log('SEATS: ', seats);

    // TODO: Implementar lógica de busca e retorno dos veículos filtrados
    return { message: 'Retorna um veículo por id.' };
  }

  @Post()
  save() {
    // TODO: Registrar um veículo
    return { message: 'Registra um veículo.' };
  }

  @Patch(':id')
  update(@Param('id') id: string) {
    console.log('ID: ', id);

    // TODO: Atualizar de um veículo (parcial)
    return { message: 'Atualiza parte de um veículo.' };
  }

  @Put(':id')
  replace(@Param('id') id: string) {
    console.log('ID: ', id);

    // TODO: Atualizar todos os dados de um veículo (substituir)
    return { message: 'Atualiza todos os dados de um veículo' };
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    console.log('ID: ', id);

    // TODO: Remover um veículo
    return { message: 'Remove um veículo.' };
  }
}
