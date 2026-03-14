import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HotelesController } from './hotel/hotel.controller';
import { HotelesService } from './hotel/hotel.service';

@Module({
  imports: [],
  controllers: [AppController, HotelesController],
  providers: [AppService, HotelesService],
})
export class AppModule {}
