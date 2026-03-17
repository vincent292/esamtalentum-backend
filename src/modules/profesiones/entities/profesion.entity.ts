import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';


@Entity('profesiones')
export class Profesion {
  @PrimaryGeneratedColumn({ name: 'idProfesion' })
  id!: number;

  @Column({ name: 'nombreProfesion', type: 'varchar', length: 150, nullable: true })
  nombreProfesion?: string;

  @OneToMany(() => User, (user) => user.profesion)
  usuarios!: User[];
}