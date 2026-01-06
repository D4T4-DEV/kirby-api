import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateKirbyDto {
  @ApiProperty({
    example: 'Kirby',
    description: 'Nombre del Kirby',
    minLength: 1,
  })
  @IsString()
  @MinLength(1)
  name: string;

  @ApiProperty({
    example: 'Pink',
    description: 'Color principal del Kirby',
  })
  @IsString()
  color: string;

  @ApiPropertyOptional({
    example: 'Fire',
    description: 'Habilidad asociada al Kirby',
  })
  @IsString()
  @IsOptional()
  ability: string;
}
