import { Module } from '@nestjs/common';
import { VehicleController } from './vehicle.controller';
import { MaintenenceController } from './maintenence/maintenence.controller';
import { InspectionController } from './inspection/inspection.controller';
import { VehicleService } from './vehicle.service';

@Module({
  controllers: [VehicleController, MaintenenceController, InspectionController],
  // Registra VehicleService como provider para que o Nest possa injetá-lo no controller
  providers: [VehicleService],
})
export class VehicleModule {}
