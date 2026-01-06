import { Module } from '@nestjs/common';
import { KirbysService } from './kirbys.service';
import { KirbysController } from './kirbys.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Kirby } from './entities/kirby.entity';
import { AbilitiesModule } from 'src/abilities/abilities.module';
import { AbilitiesService } from 'src/abilities/abilities.service';
import { Ability } from 'src/abilities/entities/ability.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Kirby, Ability]), AbilitiesModule],
  controllers: [KirbysController],
  providers: [KirbysService, AbilitiesService],
})
export class KirbysModule {}
