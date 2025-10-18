import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from "class-validator";

export class CreateCarreraDto {
  @IsInt()
  @Min(1)
  facultad_id!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre!: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsInt()
  @Min(1)
  duracion_semestres!: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  titulo_otorgado?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
