import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Convocatoria } from '../../convocatorias/entities/convocatoria.entity';

@Entity('areas')
export class Area {
  @PrimaryGeneratedColumn({ name: 'idArea' })
  id!: number;

  @Column({ name: 'nombre', type: 'varchar', length: 25 })
  nombre!: string;

  @OneToMany(() => Convocatoria, (convocatoria) => convocatoria.area)
  convocatorias!: Convocatoria[];
}