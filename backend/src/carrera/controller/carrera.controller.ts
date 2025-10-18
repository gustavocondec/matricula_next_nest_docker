import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from "@nestjs/common";
import { CarreraService } from "../service/carrera.service";
import { CreateCarreraDto } from "../dto/create-carrera.dto";
import { UpdateCarreraDto } from "../dto/update-carrera.dto";

@Controller("carreras")
export class CarreraController {
  constructor(private readonly carreraService: CarreraService) {}

  @Post()
  create(@Body() dto: CreateCarreraDto) {
    return this.carreraService.create(dto);
  }

  @Get()
  findAll() {
    return this.carreraService.findAll();
  }

  @Get("facultad/:facultad_id")
  findByFacultad(@Param("facultad_id", ParseIntPipe) facultad_id: number) {
    return this.carreraService.findByFacultad(facultad_id);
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
