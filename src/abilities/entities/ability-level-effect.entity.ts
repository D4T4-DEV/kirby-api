import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AbilityLevel } from './ability-level.entity';

@Entity('ability_level_effects')
export class AbilityLevelEffect {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  key: string;

  @Column('int')
  value: number;

  @ManyToOne(() => AbilityLevel, (level) => level.effects, {
    onDelete: 'CASCADE',
  })
  level: AbilityLevel;
}
