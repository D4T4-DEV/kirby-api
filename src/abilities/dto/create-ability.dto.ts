import {
  IsString,
  IsEnum,
  IsOptional,
  IsArray,
  IsInt,
  Min,
  ValidateNested,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum AbilityType {
  COPY = 'copy',
  ELEMENTAL = 'elemental',
  WEAPON = 'weapon',
  SUPPORT = 'support',
}


export class AbilityEffectDto {
  @ApiProperty({
    example: 'damage',
    description: 'Clave del efecto (damage, burn, freeze, etc)',
  })
  @IsString()
  key: string;

  @ApiProperty({
    example: 10,
    description: 'Valor numérico del efecto',
  })
  @IsInt()
  value: number;

  @ApiPropertyOptional({
    example: 'Aplica daño de fuego',
  })
  @IsOptional()
  @IsString()
  description?: string;
}

export class AbilityLevelDto {
  @ApiProperty({
    example: 1,
    minimum: 1,
    description: 'Nivel de la habilidad',
  })
  @IsInt()
  @Min(1)
  level: number;

  @ApiProperty({
    type: [AbilityEffectDto],
    description: 'Efectos aplicados en este nivel',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AbilityEffectDto)
  effects: AbilityEffectDto[];
}

export class CreateAbilityDto {
  @ApiProperty({
    example: 'Fire',
    description: 'Nombre de la habilidad',
  })
  @IsString()
  name: string;

  @ApiPropertyOptional({
    example: 'Habilidad elemental de fuego',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    enum: AbilityType,
    example: AbilityType.ELEMENTAL,
  })
  @IsEnum(AbilityType)
  type: AbilityType;

  @ApiPropertyOptional({
    example: 'fire-icon',
  })
  @IsOptional()
  @IsString()
  icon?: string;

  @ApiPropertyOptional({
    type: [AbilityEffectDto],
    description: 'Efectos base de la habilidad',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AbilityEffectDto)
  baseEffects?: AbilityEffectDto[];

  @ApiPropertyOptional({
    type: [AbilityLevelDto],
    description: 'Escalado de la habilidad por niveles',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AbilityLevelDto)
  levels?: AbilityLevelDto[];

  @ApiPropertyOptional({
    example: { cooldown: 5, manaCost: 10 },
    description: 'Metadata extensible',
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}
