import { Controller, Get } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

import { RiderService } from './rider.service';

@Controller()
export class RiderController {
  constructor(private readonly riderService: RiderService) {}

  @Get()
  getHello(): string {
    return this.riderService.getHello();
  }

  // @Get()
  @MessagePattern({ cmd: 'get-rider' })
  getRiderById(data: { id: string }) {
    return {
      _id: data.id,
      firstNmae: 'Jane',
      lastNmae: 'Doe',
      email: 'do@gmail.com',
    };
  }
}
