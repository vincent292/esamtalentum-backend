import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from '../../roles/entities/role.entity';
import { Pais } from '../../paises/entities/pais.entity';
import { Documento } from 'src/modules/documentos/entities/documento.entity';
import { Profesion } from 'src/modules/profesiones/entities/profesion.entity';

@Entity('usuarios')
export class User {
  @PrimaryGeneratedColumn({ name: 'id' })
 id!: number;

  @Column({ name: 'apellidoMaterno', type: 'varchar', length: 25, nullable: true })
  apellidoMaterno?: string;

  @Column({ name: 'apellidoPaterno', type: 'varchar', length: 25, nullable: true })
  apellidoPaterno?: string;

  @Column({ name: 'nombres', type: 'varchar', length: 50, nullable: true })
  nombres?: string;

  @Column({ name: 'numeroReferencia', type: 'varchar', length: 15, nullable: true })
  numeroReferencia?: string;

  @Column({ name: 'correo', type: 'varchar', length: 35, nullable: true })
  correo?: string;

  @Column({ name: 'telefono', type: 'varchar', length: 15, nullable: true })
  telefono?: string;

  @Column({ name: 'idPais', nullable: true })
  idPais?: number;

  @Column({ name: 'idDocumento', nullable: true })
  idDocumento?: number;

  @Column({ name: 'numeroDocumento', type: 'varchar', length: 20, nullable: true })
  numeroDocumento?: string;

  @Column({ name: 'fechaNacimiento', type: 'date', nullable: true })
  fechaNacimiento?: string;

  @Column({ name: 'ciudadRadicacion', type: 'varchar', length: 35, nullable: true })
  ciudadRadicacion?: string;

  @Column({ name: 'genero', type: 'varchar', length: 10, nullable: true })
  genero?: string;

  @Column({ name: 'direccion', type: 'text', nullable: true })
  direccion?: string;

  @Column({ name: 'extension', type: 'varchar', length: 10, nullable: true })
  extension?: string;

  @Column({ name: 'rutaCv', type: 'varchar', length: 150, nullable: true })
  rutaCv?: string;

  @Column({ name: 'fotografia', type: 'varchar', length: 150, nullable: true })
  fotografia?: string;

  @Column({ name: 'complemento', type: 'varchar', length: 10, nullable: true })
  complemento?: string;

  @Column({ name: 'estado', type: 'varchar', length: 15, default: 'postulante' })
 estado!: string;

  @Column({ name: 'agendado', type: 'tinyint', default: 0 })
  agendado?: number;

  @Column({ name: 'usuario', type: 'varchar', length: 50, nullable: true, unique: true })
  usuario?: string;

  @Column({ name: 'password', type: 'varchar', length: 150, nullable: true })
  password?: string;

  @Column({ name: 'idRol', nullable: true, default: 4 })
  idRol?: number;

  @Column({ name: 'idProfesion', nullable: true })
  idProfesion?: number;

  @Column({ name: 'aniosDocencia', type: 'int' })
  aniosDocencia!: number;

  @Column({ name: 'reset', type: 'tinyint', default: 0 })
  reset!: number;

  @Column({ name: 'facturacion', type: 'int' })
  facturacion!: number;

  @ManyToOne(() => Role, (role) => role.usuarios, { nullable: true })
  @JoinColumn({ name: 'idRol' })
  rol?: Role;

  @ManyToOne(() => Pais, (pais) => pais.usuarios, { nullable: true })
  @JoinColumn({ name: 'idPais' })
  pais?: Pais;

  @ManyToOne(() => Documento, (documento) => documento.usuarios, { nullable: true })
  @JoinColumn({ name: 'idDocumento' })
  documento?: Documento;

  @ManyToOne(() => Profesion, (profesion) => profesion.usuarios, { nullable: true })
  @JoinColumn({ name: 'idProfesion' })
  profesion?: Profesion;
}