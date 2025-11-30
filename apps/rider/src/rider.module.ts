import { Module } from '@nestjs/common';

import { RiderController } from './rider.controller';
import { RiderService } from './rider.service';
import { SharedConfigModule } from '@app/shared';

@Module({
  imports: [SharedConfigModule],
  controllers: [RiderController],
  providers: [RiderService],
})
export class RiderModule {}
