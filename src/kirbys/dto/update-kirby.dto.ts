import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, MinLength, IsOptional } from 'class-validator';

export class UpdateKirbyDto {
  @ApiPropertyOptional({
    example: 'Meta Kirby',
    minLength: 1,
  })
  @IsString()
  @MinLength(1)
  @IsOptional()
  name: string;

  @ApiPropertyOptional({
    example: 'Black',
  })
  @IsString()
  @IsOptional()
  color: string;

  @ApiPropertyOptional({
    example: 'Sword',
  })
  @IsString()
  @IsOptional()
  ability: string;
}
