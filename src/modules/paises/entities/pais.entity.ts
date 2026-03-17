import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('paises')
export class Pais {
  @PrimaryGeneratedColumn({ name: 'idPais' })
  id!: number;

  @Column({ name: 'nombre', type: 'varchar', length: 20, nullable: true })
  nombre?: string;

  @OneToMany(() => User, (user) => user.pais)
  usuarios!: User[];
}