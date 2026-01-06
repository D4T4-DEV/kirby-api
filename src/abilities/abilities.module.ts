import { Module } from '@nestjs/common';
import { AbilitiesService } from './abilities.service';
import { AbilitiesController } from './abilities.controller';
import { Ability } from './entities/ability.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AbilityEffect } from './entities/ability-effect.entity';
import { AbilityLevelEffect } from './entities/ability-level-effect.entity';
import { AbilityLevel } from './entities/ability-level.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Ability,
      AbilityEffect,
      AbilityLevel,
      AbilityLevelEffect,
    ]),
  ],
  controllers: [AbilitiesController],
  providers: [AbilitiesService],
  exports: [TypeOrmModule],
})
export class AbilitiesModule {}
