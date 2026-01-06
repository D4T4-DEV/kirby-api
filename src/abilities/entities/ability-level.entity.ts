import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Ability } from './ability.entity';
import { AbilityLevelEffect } from './ability-level-effect.entity';

@Entity('ability_levels')
export class AbilityLevel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('int')
  level: number;

  @ManyToOne(() => Ability, (ability) => ability.levels, {
    onDelete: 'CASCADE',
  })
  ability: Ability;

  @OneToMany(() => AbilityLevelEffect, (effect) => effect.level, {
    cascade: true,
  })
  effects: AbilityLevelEffect[];
}
