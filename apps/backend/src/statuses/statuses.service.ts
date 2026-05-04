import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Status } from './statuses.entity';
import { CreateStatusDto } from './dto/create-status.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@Injectable()
export class StatusesService {
  constructor(
    @InjectRepository(Status)
    private readonly statusesRepository: Repository<Status>,
  ) {}

  async create(data: CreateStatusDto) {
    const existing = await this.statusesRepository.findOne({
      where: { name: data.name },
    });
    if (existing) {
      throw new BadRequestException('Статус с таким именем уже существует');
    }

    const status = this.statusesRepository.create(data);
    return this.statusesRepository.save(status);
  }

  findAll(isActive?: boolean) {
    const where =
      typeof isActive === 'boolean'
        ? {
            isActive,
          }
        : {};

    return this.statusesRepository.find({
      where,
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number) {
    const status = await this.statusesRepository.findOne({ where: { id } });
    if (!status) {
      throw new NotFoundException(`Статус с id=${id} не найден`);
    }

    return status;
  }

  async update(id: number, data: UpdateStatusDto) {
    const status = await this.findOne(id);

    if (data.name && data.name !== status.name) {
      const existing = await this.statusesRepository.findOne({
        where: { name: data.name },
      });
      if (existing) {
        throw new BadRequestException(
          'Статус с таким description уже существует',
        );
      }
    }

    const updated = this.statusesRepository.create({
      ...status,
      ...data,
    });

    return this.statusesRepository.save(updated);
  }

  async remove(id: number) {
    const status = await this.findOne(id);
    await this.statusesRepository.remove(status);
    return { message: `Статус с id=${id} удален` };
  }
}
