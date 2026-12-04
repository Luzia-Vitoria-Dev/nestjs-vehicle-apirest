import { IsOptional } from 'class-validator';

// Define os query parameters opcionais aceitos na listagem de veículos
export class FindVehicleDto {
  @IsOptional()
  brand?: string;

  @IsOptional()
  seats?: number;

  @IsOptional()
  uppercase?: boolean;
}
