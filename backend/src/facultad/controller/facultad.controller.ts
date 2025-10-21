import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CreateFacultadDto } from '../dto/create-facultad.dto';
import { UpdateFacultadDto } from '../dto/update-facultad.dto';
import {
  FACULTAD_SERVICE,
  FacultadServicePort,
} from '../service/facultad.service.interface';

@Controller('facultades')
export class FacultadController {
  constructor(
    @Inject(FACULTAD_SERVICE)
    private readonly facultadService: FacultadServicePort,
  ) {}

  @Post()
  create(@Body() dto: CreateFacultadDto) {
    return this.facultadService.create(dto);
  }

  @Get()
  findAll() {
    return this.facultadService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.facultadService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFacultadDto,
  ) {
    return this.facultadService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.facultadService.remove(id);
  }
}
