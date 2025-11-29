import { IsNotEmpty, isNumber } from 'class-validator';

export class CreateCoordinatesDto {
  @IsNotEmpty()
  @isNumber()
  lng: number;
}
