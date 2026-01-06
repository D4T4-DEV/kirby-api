import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { AbilitiesService } from './abilities.service';
import { CreateAbilityDto } from './dto/create-ability.dto';
import { UpdateAbilityDto } from './dto/update-ability.dto';

@ApiTags('Abilities')
@Controller('abilities')
export class AbilitiesController {
  constructor(private readonly abilitiesService: AbilitiesService) { }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva habilidad' })
  @ApiBody({ type: CreateAbilityDto })
  @ApiResponse({ status: 201, description: 'Habilidad creada correctamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 409, description: 'El nombre de la habilidad a crear ya existe' })
  create(@Body() createAbilityDto: CreateAbilityDto) {
    return this.abilitiesService.create(createAbilityDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las habilidades' })
  @ApiResponse({ status: 200, description: 'Lista de habilidades' })
  findAll() {
    return this.abilitiesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una habilidad por ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Habilidad encontrada' })
  @ApiResponse({ status: 404, description: 'Habilidad no encontrada' })
  findOne(@Param('id') id: string) {
    return this.abilitiesService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una habilidad existente' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiBody({ type: UpdateAbilityDto })
  @ApiResponse({ status: 200, description: 'Habilidad actualizada' })
  update(@Param('id') id: string, @Body() updateAbilityDto: UpdateAbilityDto) {
    return this.abilitiesService.update(+id, updateAbilityDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una habilidad' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Habilidad eliminada' })
  remove(@Param('id') id: string) {
    return this.abilitiesService.remove(+id);
  }
}
