import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { Role } from '../roles/entities/role.entity';
import { Pais } from '../paises/entities/pais.entity';
import { Documento } from '../documentos/entities/documento.entity';
import { Profesion } from '../profesiones/entities/profesion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role, Pais, Documento, Profesion])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}