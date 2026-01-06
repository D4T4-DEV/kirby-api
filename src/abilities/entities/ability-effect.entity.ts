import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Ability } from './ability.entity';

@Entity('ability_effects')
export class AbilityEffect {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  key: string; // damage, burn, freeze

  @Column('int')
  value: number;

  @Column({ nullable: true })
  description?: string;

  @ManyToOne(() => Ability, (ability) => ability.baseEffects, {
    onDelete: 'CASCADE',
  })
  ability: Ability;
}
