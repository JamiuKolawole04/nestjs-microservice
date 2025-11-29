import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { RiderCoordinatesService } from './rider-coordinates.service';
import { CreateCoordinateDto } from './dto/create-coordinates.dto';

@Controller('rider-coordinates')
export class RiderCoordinatesController {
  constructor(
    private readonly riderCoordinatesService: RiderCoordinatesService,
  ) {}
  @Get()
  hello() {
    return 'Hello I am a rider coordinates';
  }

  @Post()
  async saveCoordinate(@Body() dto: CreateCoordinateDto) {
    const coordinate =
      await this.riderCoordinatesService.saveRiderCoordinate(dto);

    return coordinate;
  }

  @Get(':riderId')
  async getRiderCoordinates(@Param('riderId') riderId: string) {
    const coordinates =
      await this.riderCoordinatesService.getRiderCoordinates(riderId);

    return coordinates;
  }
}
