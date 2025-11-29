/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { CreateCoordinateDto } from './dto/create-coordinates.dto';
import { RiderCoordinate } from './schemas/rider-coordinates.schema';

@Injectable()
export class RiderCoordinatesService {
  constructor(
    @InjectModel(RiderCoordinate.name)
    private readonly riderCoordinateModel: Model<RiderCoordinate>,
    @Inject('RIDER_SERVICE') private readonly client: ClientProxy,
  ) {}
  async saveRiderCoordinate(createCoordinateDto: CreateCoordinateDto) {
    const coordinate =
      await this.riderCoordinateModel.create(createCoordinateDto);
    return coordinate;
  }

  async getRiderCoordinates(riderId: string) {
    const pattern = { cmd: 'get-rider' };
    const payload = { id: riderId };
    const rider = await firstValueFrom(this.client.send(pattern, payload));

    const coordinates = await this.riderCoordinateModel.find({
      rider: riderId,
    });

    return { coordinates, rider };
  }
}
