import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFacultadDto {
  @IsString()
  @MaxLength(100)
  nombre!: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  ubicacion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  decano?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
