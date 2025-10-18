import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarreraController } from './controller/carrera.controller';
import { CarreraService } from './service/carrera.service';
import { CarreraRepository } from './repository/carrera.repository';
import { Carrera } from './models/carrera.entity';
import { FacultadModule } from '../facultad/facultad.module';

@Module({
  imports: [TypeOrmModule.forFeature([Carrera]), FacultadModule],
  controllers: [CarreraController],
  providers: [CarreraService, CarreraRepository],
  exports: [CarreraRepository],
})
export class CarreraModule {}
