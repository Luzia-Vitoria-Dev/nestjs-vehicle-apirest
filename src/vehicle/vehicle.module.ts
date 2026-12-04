import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { VehicleController } from './vehicle.controller';
import { MaintenenceController } from './maintenence/maintenence.controller';
import { InspectionController } from './inspection/inspection.controller';
import { VehicleService } from './vehicle.service';
import { AuthorizationMiddleware } from 'src/middlewares/authorization/authorization.middleware';

@Module({
  controllers: [VehicleController, MaintenenceController, InspectionController],
  // Registra VehicleService como provider para que o Nest possa injetá-lo no controller
  providers: [VehicleService],
})
export class VehicleModule implements NestModule {
  // Configura o middleware para rodar nas rotas pertencentes ao VehicleController
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthorizationMiddleware).forRoutes(VehicleController);
  }
}
