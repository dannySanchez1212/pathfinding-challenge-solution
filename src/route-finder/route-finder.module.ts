import { Module } from '@nestjs/common';
import { RouteService } from './route-finder.service';
import { RouteFinderController } from './route-finder.controller';

@Module({
  controllers: [RouteFinderController],
  providers: [RouteService],
})
export class RouteFinderModule {}
