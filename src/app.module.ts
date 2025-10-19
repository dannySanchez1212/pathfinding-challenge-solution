import { Module } from '@nestjs/common';
import { RouteFinderModule } from './route-finder/route-finder.module';

@Module({
  imports: [RouteFinderModule],
})
export class AppModule {}
