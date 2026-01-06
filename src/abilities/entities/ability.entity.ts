import {
  Column,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Kirby } from 'src/kirbys/entities/kirby.entity';
import { AbilityEffect } from './ability-effect.entity';
import { AbilityLevel } from './ability-level.entity';

export enum AbilityType {
  COPY = 'copy',
  ELEMENTAL = 'elemental',
  WEAPON = 'weapon',
  SUPPORT = 'support',
}

@Entity('abilities')
export class Ability {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ nullable: true, type: 'text' })
  description?: string;

  @Column({
    type: 'enum',
    enum: AbilityType,
  })
  type: AbilityType;

  @Column({ nullable: true })
  icon?: string;

  @Column({ type: 'json', nullable: true })
  metadata?: Record<string, any>;

  // Efectos base
  @OneToMany(() => AbilityEffect, (effect) => effect.ability, {
    cascade: true,
  })
  baseEffects: AbilityEffect[];

  // Escalado
  @OneToMany(() => AbilityLevel, (level) => level.ability, {
    cascade: true,
  })
  levels: AbilityLevel[];

  // Relación con Kirby
  @OneToMany(() => Kirby, (kirby) => kirby.ability)
  kirbys: Kirby[];

  @DeleteDateColumn()
  deletedAt: Date;
}
