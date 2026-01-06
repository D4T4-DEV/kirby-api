import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAbilityDto } from './dto/create-ability.dto';
import { UpdateAbilityDto } from './dto/update-ability.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ability } from './entities/ability.entity';
import { AbilityEffect } from './entities/ability-effect.entity';
import { AbilityLevel } from './entities/ability-level.entity';

@Injectable()
export class AbilitiesService {
  constructor(
    @InjectRepository(Ability)
    private readonly abilitiesRepository: Repository<Ability>,

    @InjectRepository(AbilityEffect)
    private readonly abilityEffectsRepository: Repository<AbilityEffect>,

    @InjectRepository(AbilityLevel)
    private readonly abilityLevelsRepository: Repository<AbilityLevel>,
  ) { }

  async create(dto: CreateAbilityDto): Promise<Ability> {
    const existingAbility = await this.abilitiesRepository.findOne({
      where: { name: dto.name },
    });

    if (existingAbility) {
      throw new ConflictException(
        `Ability with name "${dto.name}" already exists`,
      );
    }

    const ability = this.abilitiesRepository.create({
      name: dto.name,
      description: dto.description,
      type: dto.type,
      icon: dto.icon,
      metadata: dto.metadata,
      baseEffects: dto.baseEffects?.map((effect) => ({
        key: effect.key,
        value: effect.value,
        description: effect.description,
      })),
      levels: dto.levels?.map((level) => ({
        level: level.level,
        effects: level.effects.map((effect) => ({
          key: effect.key,
          value: effect.value,
          description: effect.description,
        })),
      })),
    });

    return await this.abilitiesRepository.save(ability);
  }


  async findAll(): Promise<Ability[]> {
    return await this.abilitiesRepository.find();
  }

  async findOne(id: number): Promise<Ability> {
    const ability = await this.abilitiesRepository.findOne({
      where: { id },
    });

    if (!ability) {
      throw new NotFoundException(`Ability with id ${id} not found`);
    }

    return ability;
  }

  async update(id: number, dto: UpdateAbilityDto): Promise<Ability> {
    const ability = await this.findOne(id);

    // Campos simples
    Object.assign(ability, {
      name: dto.name ?? ability.name,
      description: dto.description ?? ability.description,
      type: dto.type ?? ability.type,
      icon: dto.icon ?? ability.icon,
      metadata: dto.metadata ?? ability.metadata,
    });

    // Base effects
    if (dto.baseEffects) {
      ability.baseEffects = this.abilityEffectsRepository.create(
        dto.baseEffects.map((effect) => ({
          key: effect.key,
          value: effect.value,
          description: effect.description,
          ability,
        })),
      );
    }

    // Levels (REEMPLAZO)
    if (dto.levels) {
      ability.levels = this.abilityLevelsRepository.create(
        dto.levels.map((level) => ({
          level: level.level,
          ability,
          effects: level.effects.map((effect) => ({
            key: effect.key,
            value: effect.value,
            description: effect.description,
          })),
        })),
      );
    }

    return await this.abilitiesRepository.save(ability);
  }

  async remove(id: number): Promise<void> {
    const ability = await this.findOne(id);
    await this.abilitiesRepository.remove(ability);
  }
}
