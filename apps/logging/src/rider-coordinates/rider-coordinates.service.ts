import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreateCoordinateDto } from './dto/create-coordinates.dto';
import { RiderCoordinate } from './schemas/rider-coordinates.schema';

@Injectable()
export class RiderCoordinatesService {
  constructor(
    @InjectModel(RiderCoordinate.name)
    private readonly riderCoordinateModel: Model<RiderCoordinate>,
  ) {}
  async saveRiderCoordinate(createCoordinateDto: CreateCoordinateDto) {
    const coordinate =
      await this.riderCoordinateModel.create(createCoordinateDto);
    return coordinate;
  }

  async getCoordinates() {
    const coordinates = await this.riderCoordinateModel.find();

    return coordinates;
  }
}
