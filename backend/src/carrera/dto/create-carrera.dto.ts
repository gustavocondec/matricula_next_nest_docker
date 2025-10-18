import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateCarreraDto {
  @IsInt()
  @Min(1)
  facultadId!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre!: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsInt()
  @Min(1)
  duracionSemestres!: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  tituloOtorgado?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
