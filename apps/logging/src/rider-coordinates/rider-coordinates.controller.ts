import { Controller, Get } from '@nestjs/common';

@Controller('rider-coordinates')
export class RiderCoordinatesController {
  @Get()
  hello() {
    return 'Hello I am a rider coordinates';
  }
}
