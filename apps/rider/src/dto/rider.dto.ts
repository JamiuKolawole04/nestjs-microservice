import { IsNotEmpty, IsString } from 'class-validator';

export class GetRiderByIdDto {
  @IsNotEmpty()
  @IsString()
  id: string;
}
