import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateCoordinateDto {
  @IsNotEmpty()
  @IsNumber()
  lat: number;

  @IsNotEmpty()
  @IsNumber()
  lng: number;

  @IsNotEmpty()
  @IsString()
  rider: string;
}
