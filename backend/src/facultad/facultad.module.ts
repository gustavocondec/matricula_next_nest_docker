import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacultadController } from './controller/facultad.controller';
import { FacultadService } from './service/facultad.service';
import { FacultadRepository } from './repository/facultad.repository';
import { Facultad } from './models/facultad.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Facultad])],
  controllers: [FacultadController],
  providers: [FacultadService, FacultadRepository],
  exports: [FacultadRepository, FacultadService],
})
export class FacultadModule {}
