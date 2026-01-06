import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateKirbyDto } from './dto/create-kirby.dto';
import { UpdateKirbyDto } from './dto/update-kirby.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Kirby } from './entities/kirby.entity';
import { Ability } from 'src/abilities/entities/ability.entity';

@Injectable()
export class KirbysService {
  constructor(
    @InjectRepository(Kirby)
    private readonly kirbyRepository: Repository<Kirby>,
    @InjectRepository(Ability)
    private abilitiesRepository: Repository<Ability>,
  ) { }

  async create(createKirbyDto: CreateKirbyDto) {
    const ability = await this.abilitiesRepository.findOneBy({
      name: createKirbyDto.ability,
    });

    if (!ability) {
      throw new BadRequestException('Ability not found');
    }

    const kirby = this.kirbyRepository.create({
      name: createKirbyDto.name,
      color: createKirbyDto.color,
      ability: ability,
    });

    return await this.kirbyRepository.save(kirby);
  }

  async findAll() {
    return await this.kirbyRepository.find({
      relations: {
        ability: true,
      },
    });
  }

  async findOne(id: number) {
    return await this.kirbyRepository.findOne({
      where: { id },
      relations: {
        ability: true,
      },
    });
  }

  async update(id: number, updateKirbyDto: UpdateKirbyDto) {
    const kirby = await this.kirbyRepository.findOneBy({ id });
    if (!kirby) {
      throw new BadRequestException('Kirby not found');
    }

    let ability;
    if (updateKirbyDto.ability) {
      ability = await this.abilitiesRepository.findOneBy({
        name: UpdateKirbyDto.name,
      });

      if (!ability) {
        throw new BadRequestException('Breed not found');
      }
    }

    return await this.kirbyRepository.save({
      ...kirby,
      ...updateKirbyDto,
      ability,
    });
  }

  async remove(id: number) {
    return await this.kirbyRepository.softDelete({ id });
  }
}
