import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  ParseArrayPipe,
  ParseBoolPipe,
  ParseFloatPipe,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  Res,
  UploadedFile,
  UseInterceptors,
  UsePipes,
} from '@nestjs/common';
import { SaveVehicleDto } from './dto/save-vehicle.dto';
import { SaveVehicleHeadersDto } from './dto/save-vehicle-headers.dto';
import { FindVehicleDto } from './dto/find-vehicle.dto';
import { FindByIdVehicleDto } from './dto/find-by-id-vehicle.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express, Response } from 'express';
import 'multer';
import { VehicleService } from './vehicle.service';
import { CurrencyPipe } from 'src/pipes/currency/currency.pipe';
import { UppercasePipe } from 'src/pipes/uppercase/uppercase.pipe';

@Controller('api/v1/vehicle')
export class VehicleController {
  // Injeta VehicleService automaticamente via construtor (Dependency Injection)
  constructor(private vehicleService: VehicleService) {}

  // Recebe todos os query params agrupados no objeto tipado por FindVehicleDto
  @Get()
  findAll(@Query() data: FindVehicleDto) {
    return this.vehicleService.findAll(data);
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

  // Intercepta o campo 'cover' de requisições multipart/form-data via Multer
  @Post()
  @UseInterceptors(FileInterceptor('cover'))
  save(
    @Body() body: SaveVehicleDto,
    @UploadedFile() cover: Express.Multer.File,
    @Headers() headers: SaveVehicleHeadersDto,
  ) {
    // Campos de texto enviados no form-data
    console.log('BODY: ', body);
    // Metadados e buffer/arquivo processado pelo FileInterceptor('cover')
    console.log('COVER: ', cover);
    // Cabeçalhos HTTP da requisição
    console.log('HEADERS: ', headers);

    // TODO: Registrar um veículo
    return { message: 'Registra um veículo.' };
  }

  // @UsePipes(UppercasePipe) define o escopo de método para os parâmetros do handler
  @Patch()
  @UsePipes(UppercasePipe)
  update(
    @Query('id', ParseIntPipe) id: number,
    @Body('brand') brand: string,
    @Body('model') model: string,
    @Body('color') color: string,
    @Body('year', new DefaultValuePipe(2025), ParseIntPipe) year: number,
    @Body('seats', new DefaultValuePipe(5), ParseIntPipe) seats: number,
    @Body('doors', new DefaultValuePipe(4), ParseIntPipe) doors: number,
    @Body('isEletric', ParseBoolPipe) isEletric: boolean,
    @Body('engine', ParseFloatPipe) engine: number,
    @Body('features', ParseArrayPipe) features: Array<string>,
    @Body('purchaseValue', new CurrencyPipe())
    purchaseValue: string,
  ) {
    console.log('Dentro do Controller: ');
    console.log(
      brand,
      model,
      color,
      year,
      seats,
      doors,
      isEletric,
      engine,
      features,
      purchaseValue,
    );

    // TODO: Atualizar de um veículo (parcial)
    return { message: 'Atualiza parte de um veículo.' };
  }

  // Converte o parâmetro de rota :id para number antes de montar a resposta 202
  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    console.log('ID: ', id);

    // TODO: Atualizar todos os dados de um veículo (substituir)
    return res
      .status(HttpStatus.ACCEPTED)
      .json({ message: 'Atualiza todos os dados de um veículo' });
  }

  // Usa HttpStatus.NO_CONTENT (204) com @HttpCode() mantendo a resposta padrão do Nest.js
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: string) {
    console.log('ID: ', id);

    // TODO: Remover um veículo
    return { message: 'Remove um veículo.' };
  }
}
