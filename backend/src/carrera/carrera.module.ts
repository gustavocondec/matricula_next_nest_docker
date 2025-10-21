import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CarreraController } from "./controller/carrera.controller";
import { CarreraService } from "./service/carrera.service";
import { CarreraRepository } from "./repository/carrera.repository";
import { Carrera } from "./models/carrera.entity";
import { FacultadModule } from "../facultad/facultad.module";
import { CARRERA_SERVICE } from "./service/carrera.service.interface";
import { CARRERA_REPOSITORY } from "./repository/carrera.repository.interface";

@Module({
  imports: [TypeOrmModule.forFeature([Carrera]), FacultadModule],
  controllers: [CarreraController],
  providers: [
    {
      provide: CARRERA_SERVICE,
      useClass: CarreraService,
    },
    {
      provide: CARRERA_REPOSITORY,
      useClass: CarreraRepository,
    },
  ],
  exports: [CARRERA_SERVICE, CARRERA_REPOSITORY],
})
export class CarreraModule {}
