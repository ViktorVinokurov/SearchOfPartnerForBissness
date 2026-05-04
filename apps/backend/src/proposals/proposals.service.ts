import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proposal } from './proposals.entity';
import { CreateProposalDto, UpdateProposalDto } from './dto/proposals.dto';
import { join } from 'path';
import { mkdir, writeFile } from 'fs/promises';
import { randomUUID } from 'crypto';
import { User } from 'src/users/users.entity';
import { Status } from 'src/statuses/statuses.entity';
@Injectable()
export class ProposalsService {
  constructor(
    @InjectRepository(Proposal)
    private readonly proposalRepository: Repository<Proposal>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Status)
    private readonly statusRepository: Repository<Status>,
  ) {}

  private readonly uploadsDir = join(process.cwd(), 'uploads', 'proposals');

  private getFileExtension(filename: string): string {
    const parts = filename.split('.');
    const extension =
      parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
    return extension || 'bin';
  }

  private async saveFile(
    file: Express.Multer.File,
    folder: string,
  ): Promise<string> {
    const targetDir = join(this.uploadsDir, folder);
    await mkdir(targetDir, { recursive: true });

    const extension = this.getFileExtension(file.originalname);
    const filename = `${randomUUID()}.${extension}`;
    const absolutePath = join(targetDir, filename);

    await writeFile(absolutePath, file.buffer);
    return `/api/uploads/proposals/${folder}/${filename}`;
  }

  private async ensureUserExists(idUser: number) {
    const user = await this.userRepository.findOne({ where: { id: idUser } });
    if (!user) {
      throw new BadRequestException(`Пользователь с id=${idUser} не найден`);
    }
  }

  private async ensureStatusExists(statusId: number) {
    const status = await this.statusRepository.findOne({
      where: { id: statusId },
    });
    if (!status) {
      throw new BadRequestException(`Статус с id=${statusId} не найден`);
    }
  }

  private async resolveStatusId(statusId?: number): Promise<number> {
    if (typeof statusId === 'number' && statusId > 0) {
      await this.ensureStatusExists(statusId);
      return statusId;
    }

    const defaultStatus =
      (await this.statusRepository.findOne({
        where: { isActive: true },
        order: { id: 'ASC' },
      })) ??
      (await this.statusRepository.findOne({
        order: { id: 'ASC' },
      }));

    if (!defaultStatus) {
      throw new BadRequestException(
        'Не найден статус по умолчанию. Создайте хотя бы один статус.',
      );
    }

    return defaultStatus.id;
  }

  findByFilters(params: {
    idUser?: number;
    categoryId?: number;
    statusId?: number;
    city?: string;
  }) {
    return this.proposalRepository.find({
      where: params,
      relations: {
        user: true,
        status: true,
        category: true,
      },
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const proposal = await this.proposalRepository.findOne({
      where: { id },
      relations: {
        user: true,
        status: true,
        category: true,
      },
    });

    if (!proposal) {
      throw new NotFoundException(`Предложение с id=${id} не найдено`);
    }

    return proposal;
  }

  async create(
    data: CreateProposalDto,
    idUser: number,
    files: {
      financialModel?: Express.Multer.File[];
      businessPlan?: Express.Multer.File[];
      projectPresentation?: Express.Multer.File[];
    },
  ) {
    const financialModelFile = files.financialModel?.[0];
    const businessPlanFile = files.businessPlan?.[0];
    const projectPresentationFile = files.projectPresentation?.[0];

    if (!financialModelFile || !businessPlanFile) {
      throw new BadRequestException(
        'Поля financialModel и businessPlan обязательны',
      );
    }

    const resolvedStatusIdPromise = this.resolveStatusId(data.statusId);
    await this.ensureUserExists(idUser);
    const resolvedStatusId = await resolvedStatusIdPromise;

    const [financialModelPath, businessPlanPath, projectPresentationPath] =
      await Promise.all([
        this.saveFile(financialModelFile, 'financial-model'),
        this.saveFile(businessPlanFile, 'business-plan'),
        projectPresentationFile
          ? this.saveFile(projectPresentationFile, 'project-presentation')
          : Promise.resolve(undefined),
      ]);

    const proposal = this.proposalRepository.create({
      ...data,
      idUser: idUser,
      statusId: resolvedStatusId,
      financialModel: financialModelPath,
      businessPlan: businessPlanPath,
      projectPresentation: projectPresentationPath,
    });

    return this.proposalRepository.save(proposal);
  }

  async update(
    id: number,
    data: UpdateProposalDto,
    files: {
      financialModel?: Express.Multer.File[];
      businessPlan?: Express.Multer.File[];
      projectPresentation?: Express.Multer.File[];
    },
  ) {
    const proposal = await this.findOne(id);

    if (data.statusId !== undefined) {
      await this.ensureStatusExists(data.statusId);
    }

    const financialModelFile = files.financialModel?.[0];
    const businessPlanFile = files.businessPlan?.[0];
    const projectPresentationFile = files.projectPresentation?.[0];

    const nextFinancialModel = financialModelFile
      ? await this.saveFile(financialModelFile, 'financial-model')
      : proposal.financialModel;
    const nextBusinessPlan = businessPlanFile
      ? await this.saveFile(businessPlanFile, 'business-plan')
      : proposal.businessPlan;
    const nextProjectPresentation = projectPresentationFile
      ? await this.saveFile(projectPresentationFile, 'project-presentation')
      : proposal.projectPresentation;

    const updatedProposal = this.proposalRepository.create({
      ...proposal,
      ...data,
      financialModel: nextFinancialModel,
      businessPlan: nextBusinessPlan,
      projectPresentation: nextProjectPresentation,
    });

    return this.proposalRepository.save(updatedProposal);
  }

  async remove(id: number) {
    const proposal = await this.findOne(id);
    await this.proposalRepository.remove(proposal);
    return { message: `Предложение с id=${id} удалено` };
  }
  async updateStatus(id: number, statusId: number) {
    await this.ensureStatusExists(statusId);
    await this.findOne(id);
    await this.proposalRepository.update({ id }, { statusId });
    return this.findOne(id);
  }
}
