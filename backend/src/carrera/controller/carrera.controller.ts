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
} from "@nestjs/common";
import { CreateCarreraDto } from "../dto/create-carrera.dto";
import { UpdateCarreraDto } from "../dto/update-carrera.dto";
import {
  CARRERA_SERVICE,
  CarreraServicePort,
} from "../service/carrera.service.interface";

@Controller("carreras")
export class CarreraController {
  constructor(
    @Inject(CARRERA_SERVICE)
    private readonly carreraService: CarreraServicePort
  ) {}

  @Post()
  create(@Body() dto: CreateCarreraDto) {
    return this.carreraService.create(dto);
  }

  @Get()
  findAll() {
    return this.carreraService.findAll();
  }

  @Get("facultad/:facultad_id")
  findByFacultad(@Param("facultad_id", ParseIntPipe) facultadId: number) {
    return this.carreraService.findByFacultad(facultadId);
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.carreraService.findOne(id);
  }

  @Put(":id")
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateCarreraDto) {
    return this.carreraService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.carreraService.remove(id);
  }
}
