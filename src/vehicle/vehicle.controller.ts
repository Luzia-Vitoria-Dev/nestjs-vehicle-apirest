import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  UploadedFile,
  UseFilters,
  UseInterceptors,
  UsePipes,
} from '@nestjs/common';
import 'multer';
import { SaveVehicleDto } from './dto/save-vehicle.dto';
import { FindVehicleDto } from './dto/find-vehicle.dto';
import { FindByIdVehicleDto } from './dto/find-by-id-vehicle.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { VehicleService } from './vehicle.service';
import { UppercasePipe } from 'src/pipes/uppercase/uppercase.pipe';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { CurrencyPipe } from 'src/pipes/currency/currency.pipe';
import { FileValidationPipe } from 'src/pipes/file-validation/file-validation.pipe';
import { ResponseDataFilterInterceptor } from './interceptors/response-data-filter/response-data-filter.interceptor';
import { Roles } from 'src/decorators/roles/roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { GetId } from 'src/decorators/get-id.decorator';
import { DeleteDecorator } from './decorators/delete-decorator.decorator';
import { ServiceErrorToHttpExceptionFilter } from 'src/filters/service-error-to-http-exception/service-error-to-http-exception.filter';
import { TooManyRequestsHttpException } from 'src/errors/too-many-requests-http-exception';

@Controller('api/v1/vehicle')
export class VehicleController {
  // Injeta VehicleService automaticamente via construtor (Dependency Injection)
  constructor(private vehicleService: VehicleService) {}

  // Recebe todos os query params agrupados no objeto tipado por FindVehicleDto
  // Define metadado 'roles' = [UserRole.PUBLIC] para o manipulador findAll()
  @Get()
  @Roles(UserRole.PUBLIC)
  @UseInterceptors(new ResponseDataFilterInterceptor(['vin']))
  findAll(@Query() data: FindVehicleDto) {
    console.log('Passamos pelo manipulador de rota');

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

  // Instancia FileValidationPipe exigindo 'image/jpeg' e limite de 3 MB
  // Define metadado 'roles' = [UserRole.ADMIN] para o manipulador save()
  @Post()
  @Roles(UserRole.ADMIN)
  @UseInterceptors(FileInterceptor('cover'))
  save(
    @Body() body: SaveVehicleDto,
    @Body('purchaseValue', new CurrencyPipe()) purchaseValue: string,
    @UploadedFile(new FileValidationPipe(['image/jpeg'], 3 * 1024 * 1024))
    cover: Express.Multer.File,
    // @Headers() headers: SaveVehicleHeadersDto,
  ) {
    // Campos de texto enviados no form-data
    // console.log({ ...body, purchaseValue });
    // Metadados e buffer/arquivo processado pelo FileInterceptor('cover')
    console.log('COVER: ', cover);
    // Cabeçalhos HTTP da requisição
    // console.log('HEADERS: ', headers);

    // TODO: Registrar um veículo
    return { message: 'Registra um veículo.' };
  }

  // Valida o objeto body contra UpdateVehicleDto usando ValidationPipe
  // LoggingInterceptor agora vem do nível global (main.ts), sem @UseInterceptors(LoggingInterceptor) aqui
  // Mantém @UsePipes(UppercasePipe) no escopo do método
  @Patch()
  @UsePipes(UppercasePipe)
  async update(
    @Query('id', ParseIntPipe) id: number,
    @Body() body: UpdateVehicleDto,
  ) {
    console.log('Dentro do Controller:');
    // console.log(body);

    // Simula operação lenta (6s > 5s de timeout configurado no interceptor)
    await new Promise((resolve) => setTimeout(resolve, 6000));

    // TODO: Atualizar de um veículo (parcial)
    return { message: 'Atualiza parte de um veículo.' };
  }

  // Delega a conversão de erros para ServiceErrorToHttpExceptionFilter e a formatação para ErrorDetailFilter
  @Put(':id')
  @UseFilters(ServiceErrorToHttpExceptionFilter)
  @Roles(UserRole.PUBLIC)
  replace(@Param('id', ParseIntPipe) id: number) {
    /*
    try {
      return this.vehicleService.replace(id);
    } catch (error: unknown) {
      if (error instanceof RecordNotFoundError) {
        throw new NotFoundException(error.message);
      }
      throw new InternalServerErrorException();
    }
    */

    return this.vehicleService.replace(id);
  }

  // Lança TooManyRequestsHttpException (429) para ser formatada pelo ErrorDetailFilter global
  @DeleteDecorator()
  delete(@GetId() id: string) {
    throw new TooManyRequestsHttpException();
    console.log(`Remove um veículo ${id}`);

    // TODO: Remover um veículo
    return { message: `Remove um veículo ${id}` };
  }
}
