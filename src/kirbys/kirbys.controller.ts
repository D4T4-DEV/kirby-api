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
import { KirbysService } from './kirbys.service';
import { CreateKirbyDto } from './dto/create-kirby.dto';
import { UpdateKirbyDto } from './dto/update-kirby.dto';

@ApiTags('Kirbys')
@Controller('kirbys')
export class KirbysController {
  constructor(private readonly kirbysService: KirbysService) { }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo Kirby' })
  @ApiBody({ type: CreateKirbyDto })
  @ApiResponse({ status: 201, description: 'Kirby creado correctamente' })
  @ApiResponse({ status: 400, description: 'Ability no encontrada' })
  create(@Body() createKirbyDto: CreateKirbyDto) {
    return this.kirbysService.create(createKirbyDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los Kirbys' })
  @ApiResponse({ status: 200, description: 'Lista de Kirbys' })
  findAll() {
    return this.kirbysService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un Kirby por ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Kirby encontrado' })
  @ApiResponse({ status: 404, description: 'Kirby no encontrado' })
  findOne(@Param('id') id: number) {
    return this.kirbysService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un Kirby existente' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiBody({ type: UpdateKirbyDto })
  @ApiResponse({ status: 200, description: 'Kirby actualizado' })
  @ApiResponse({ status: 400, description: 'Kirby o Ability no encontrados' })
  update(@Param('id') id: number, @Body() updateKirbyDto: UpdateKirbyDto) {
    return this.kirbysService.update(+id, updateKirbyDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un Kirby (soft delete)' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Kirby eliminado' })
  remove(@Param('id') id: number) {
    return this.kirbysService.remove(+id);
  }
}
