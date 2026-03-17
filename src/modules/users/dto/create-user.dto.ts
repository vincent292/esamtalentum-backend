import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateUserDto {
  @IsOptional()
  @IsString()
  @MaxLength(25)
  apellidoMaterno?: string;

  @IsOptional()
  @IsString()
  @MaxLength(25)
  apellidoPaterno?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  nombres?: string;

  @IsOptional()
  @IsString()
  @MaxLength(35)
  correo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(15)
  telefono?: string;

  @IsOptional()
  @IsInt()
  idPais?: number;

  @IsOptional()
  @IsInt()
  idDocumento?: number;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  numeroDocumento?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  usuario?: string;

  @IsOptional()
  @IsString()
  password?: string;

  @IsOptional()
  @IsInt()
  idRol?: number;

  @IsOptional()
  @IsInt()
  idProfesion?: number;

  @IsInt()
  aniosDocencia!: number;

  @IsInt()
  facturacion!: number;
}