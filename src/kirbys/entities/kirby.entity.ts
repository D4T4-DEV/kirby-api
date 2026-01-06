import { Ability } from 'src/abilities/entities/ability.entity';
import {
  Column,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';

@Entity()
export class Kirby {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  color: string;

  @ManyToOne(() => Ability, (ability) => ability.kirbys, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'ability_id' })
  ability?: Ability;

  @DeleteDateColumn()
  deletedAt: Date;
}
