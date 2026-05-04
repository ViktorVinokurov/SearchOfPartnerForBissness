import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './roles.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly rolesRepository: Repository<Role>,
  ) {}

  async createRole(data: CreateRoleDto) {
    const existingRole = await this.rolesRepository.findOne({
      where: { name: data.name },
    });
    if (existingRole) {
      throw new BadRequestException('Роль с таким именем уже существует');
    }

    const role = this.rolesRepository.create(data);
    return this.rolesRepository.save(role);
  }

  getAllRoles() {
    return this.rolesRepository.find({
      order: { id: 'ASC' },
    });
  }

  async getRoleById(id: number) {
    const role = await this.rolesRepository.findOne({ where: { id } });
    if (!role) {
      throw new NotFoundException(`Роль с id=${id} не найдена`);
    }
    return role;
  }

  async updateRole(id: number, data: UpdateRoleDto) {
    const role = await this.getRoleById(id);

    if (data.name && data.name !== role.name) {
      const existingRole = await this.rolesRepository.findOne({
        where: { name: data.name },
      });
      if (existingRole) {
        throw new BadRequestException('Роль с таким именем уже существует');
      }
    }

    const updatedRole = this.rolesRepository.create({
      ...role,
      ...data,
    });
    return this.rolesRepository.save(updatedRole);
  }

  async deleteRole(id: number) {
    const role = await this.getRoleById(id);
    await this.rolesRepository.remove(role);
    return { message: `Роль с id=${id} удалена` };
  }
}
