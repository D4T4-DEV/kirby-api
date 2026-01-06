import {
  ApiPropertyOptional,
} from '@nestjs/swagger';
import {
  IsString,
  IsEnum,
  IsOptional,
  IsArray,
  IsObject,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { AbilityType } from './create-ability.dto';
import { AbilityEffectDto, AbilityLevelDto } from './create-ability.dto';

export class UpdateAbilityDto {
  // Identidad visual / descriptiva
  @ApiPropertyOptional({
    example: 'Fire Plus',
    description: 'Nombre actualizado de la habilidad',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    example: 'Versión mejorada de la habilidad de fuego',
    description: 'Descripción de la habilidad',
  })
  @IsOptional()
  @IsString()
  description?: string;

  // Clasificación
  @ApiPropertyOptional({
    enum: AbilityType,
    example: AbilityType.ELEMENTAL,
    description: 'Tipo de habilidad',
  })
  @IsOptional()
  @IsEnum(AbilityType)
  type?: AbilityType;

  // Icono
  @ApiPropertyOptional({
    example: 'fire-icon-upgraded',
    description: 'Icono o referencia visual',
  })
  @IsOptional()
  @IsString()
  icon?: string;

  // Efectos base (REEMPLAZO completo si viene)
  @ApiPropertyOptional({
    type: [AbilityEffectDto],
    description:
      'Lista completa de efectos base. Si se envía, reemplaza los existentes.',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AbilityEffectDto)
  baseEffects?: AbilityEffectDto[];

  // Niveles (REEMPLAZO completo si viene)
  @ApiPropertyOptional({
    type: [AbilityLevelDto],
    description:
      'Lista completa de niveles de la habilidad. Si se envía, reemplaza los existentes.',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AbilityLevelDto)
  levels?: AbilityLevelDto[];

  // Metadata extensible
  @ApiPropertyOptional({
    example: {
      cooldown: 4,
      manaCost: 8,
    },
    description: 'Metadata adicional y extensible de la habilidad',
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}
