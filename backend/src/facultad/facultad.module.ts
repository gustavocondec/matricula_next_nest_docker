import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { FacultadController } from "./controller/facultad.controller";
import { FacultadService } from "./service/facultad.service";
import { FacultadRepository } from "./repository/facultad.repository";
import { Facultad } from "./models/facultad.entity";
import { FACULTAD_SERVICE } from "./service/facultad.service.interface";
import { FACULTAD_REPOSITORY } from "./repository/facultad.repository.interface";

@Module({
  imports: [TypeOrmModule.forFeature([Facultad])],
  controllers: [FacultadController],
  providers: [
    {
      provide: FACULTAD_SERVICE,
      useClass: FacultadService,
    },
    {
      provide: FACULTAD_REPOSITORY,
      useClass: FacultadRepository,
    },
  ],
  exports: [FACULTAD_SERVICE, FACULTAD_REPOSITORY],
})
export class FacultadModule {}
