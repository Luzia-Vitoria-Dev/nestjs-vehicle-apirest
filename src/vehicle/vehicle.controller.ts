import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { SaveVehicleDto } from './dto/save-vehicle.dto';
import { SaveVehicleHeadersDto } from './dto/save-vehicle-headers.dto';
import { FindVehicleDto } from './dto/find-vehicle.dto';
import { FindByIdVehicleDto } from './dto/find-by-id-vehicle.dto';

@Controller('api/v1/vehicle')
export class VehicleController {
  // Recebe todos os query params agrupados no objeto tipado por FindVehicleDto
  @Get()
  findAll(@Query() data: FindVehicleDto) {
    console.log('Dados via Query String: ', data);

    // TODO: Retornar todos os registros de veículos
    return [{ brand: 'Toyota' }, { brand: 'Ford' }];
  }

  // @Param('id') extrai o valor literal do segmento :id (ex: '1')
  @Get(':id')
  findOne(@Param('id') id: FindByIdVehicleDto) {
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

  // Combina @Body() tipado com SaveVehicleDto e @Headers() tipado com SaveVehicleHeaders
  @Post()
  save(
    @Body() body: SaveVehicleDto,
    @Headers() headers: SaveVehicleHeadersDto,
  ) {
    console.log('BODY: ', body);
    console.log('HEADERS: ', headers);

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
