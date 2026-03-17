import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn({ name: 'idRol' })
  id!: number;

  @Column({ name: 'nombreRol', type: 'varchar', length: 35, nullable: true })
  nombreRol?: string;

  @OneToMany(() => User, (user) => user.rol)
  usuarios!: User[];
}