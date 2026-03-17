import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('documentos')
export class Documento {
  @PrimaryGeneratedColumn({ name: 'idDocumentos' })
  id!: number;

  @Column({ name: 'tipo', type: 'varchar', length: 15 })
  tipo!: string;

  @OneToMany(() => User, (user) => user.documento)
  usuarios!: User[];
}