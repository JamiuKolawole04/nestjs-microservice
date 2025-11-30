import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { LoggingController } from './logging.controller';
import { LoggingService } from './logging.service';
import { RiderCoordinatesModule } from './rider-coordinates/rider-coordinates.module';
import { SharedConfigModule } from '@app/shared';

@Module({
  imports: [
    SharedConfigModule,
    MongooseModule.forRoot(
      'mongodb://root:password@localhost:27017/logs_db?authSource=admin',
    ),
    RiderCoordinatesModule,
  ],
  controllers: [LoggingController],
  providers: [LoggingService],
})
export class LoggingModule {}
