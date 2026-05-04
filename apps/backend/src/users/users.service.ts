import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { ProfileResponseDto, UpdateProfileDto } from './dto/update-profile.dto';
import bcrypt from 'bcrypt';
import { mkdir, unlink, writeFile } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from 'src/roles/roles.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(data: CreateUserDto, photo?: Express.Multer.File) {
    const existingUser = await this.userRepository.findOne({
      where: [{ email: data.email }],
    });
    if (existingUser) {
      throw new BadRequestException('Пользователь уже есть в системе');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const { photo: clientPhoto, ...userFields } = data;
    const safeClientPhoto =
      typeof clientPhoto === 'string' &&
      clientPhoto !== '[object File]' &&
      clientPhoto.trim().length > 0
        ? clientPhoto
        : undefined;
    const photoUrl = photo
      ? await this.saveAvatarToPublicUrl(photo)
      : (safeClientPhoto ?? '');
    const newUser = this.userRepository.create({
      ...userFields,
      password: hashedPassword,
      photo: photoUrl,
    });
    return this.userRepository.save(newUser);
  }

  getAllUsers() {
    return this.userRepository.find();
  }

  async getAllUsersWithRoles() {
    const usersWithRoles = await this.userRepository
      .createQueryBuilder('u')
      .leftJoin(
        Role,
        'r',
        `r.id = ANY(
          COALESCE(
            ARRAY(
              SELECT CAST(role_item AS int)
              FROM regexp_split_to_table(COALESCE(u.role, ''), ',') AS role_item
              WHERE role_item ~ '^[0-9]+$'
            ),
            ARRAY[]::int[]
          )
        )`,
      )
      .select('u.id', 'id')
      .addSelect('u.photo', 'photo')
      .addSelect('u.firstName', 'firstName')
      .addSelect('u.lastName', 'lastName')
      .addSelect('u.patronimic', 'patronimic')
      .addSelect('u.email', 'email')
      .addSelect('u.login', 'login')
      .addSelect('u.phone', 'phone')
      .addSelect('u.isActive', 'isActive')
      .addSelect('u.isDeleted', 'isDeleted')
      .addSelect('u.isBlocked', 'isBlocked')
      .addSelect('u.created_at', 'created_at')
      .addSelect(
        `COALESCE(
          json_agg(
            json_build_object(
              'id', r.id,
              'name', r.name,
              'description', r.description,
              'isActive', r."isActive"
            )
          ) FILTER (WHERE r.id IS NOT NULL),
          '[]'::json
        )`,
        'role',
      )
      .groupBy('u.id')
      .addGroupBy('u.photo')
      .addGroupBy('u.firstName')
      .addGroupBy('u.lastName')
      .addGroupBy('u.patronimic')
      .addGroupBy('u.email')
      .addGroupBy('u.login')
      .addGroupBy('u.phone')
      .addGroupBy('u.isActive')
      .addGroupBy('u.isDeleted')
      .addGroupBy('u.isBlocked')
      .addGroupBy('u.created_at')
      .getRawMany();

    return usersWithRoles.map((item) => ({
      id: Number(item.id),
      photo: item.photo,
      firstName: item.firstName,
      lastName: item.lastName,
      patronimic: item.patronimic,
      email: item.email,
      login: item.login,
      phone: item.phone,
      isActive: item.isActive,
      isDeleted: item.isDeleted,
      isBlocked: item.isBlocked,
      created_at: item.created_at,
      role: item.role ?? [],
    }));
  }

  async getUserById(id: number) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`Пользователь с id=${id} не найден`);
    }
    return user;
  }

  async getUserByEmail(email: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new NotFoundException(`Пользователь с email = ${email} не найден`);
    }
    return user;
  }

  getUserByLoginOrEmail(loginOrEmail: string) {
    return this.userRepository.findOne({
      where: [{ login: loginOrEmail }, { email: loginOrEmail }],
    });
  }

  private readonly uploadsDir = join(process.cwd(), 'uploads', 'avatars');

  private async saveAvatarToPublicUrl(
    photo: Express.Multer.File,
  ): Promise<string> {
    await mkdir(this.uploadsDir, { recursive: true });
    const extension = this.getFileExtension(photo.originalname, photo.mimetype);
    const filename = `${randomUUID()}.${extension}`;
    const absolutePath = join(this.uploadsDir, filename);
    await writeFile(absolutePath, photo.buffer);
    return `/api/uploads/avatars/${filename}`;
  }

  private getFileExtension(filename: string, mimeType: string): string {
    const normalizedMimeType = mimeType.toLowerCase();
    if (normalizedMimeType === 'image/jpeg') {
      return 'jpg';
    }

    if (normalizedMimeType === 'image/png') {
      return 'png';
    }

    if (normalizedMimeType === 'image/webp') {
      return 'webp';
    }

    if (normalizedMimeType === 'image/gif') {
      return 'gif';
    }

    const parts = filename.split('.');
    const extension =
      parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
    return extension || 'jpg';
  }

  private toProfileResponse(user: User): ProfileResponseDto {
    return {
      photo: user.photo,
      firstName: user.firstName,
      lastName: user.lastName,
      patronimic: user.patronimic,
      email: user.email,
      phone: user.phone,
    };
  }

  async updateProfileUser(
    id: number,
    data: UpdateProfileDto,
    photo?: Express.Multer.File,
  ): Promise<ProfileResponseDto> {
    const currentUser = await this.getUserById(id);
    const payload: Partial<User> = {};

    if (typeof data.firstName === 'string') payload.firstName = data.firstName;
    if (typeof data.lastName === 'string') payload.lastName = data.lastName;
    if (typeof data.patronimic === 'string')
      payload.patronimic = data.patronimic;
    if (typeof data.phone === 'string') payload.phone = data.phone;
    if (typeof data.email === 'string') {
      const existingUserByEmail = await this.userRepository.findOne({
        where: { email: data.email },
      });
      if (existingUserByEmail && existingUserByEmail.id !== id) {
        throw new BadRequestException(
          'Пользователь с таким email уже существует',
        );
      }
      payload.email = data.email;
    }

    if (photo) {
      payload.photo = await this.saveAvatarToPublicUrl(photo);

      if (currentUser.photo?.startsWith('/api/uploads/avatars/')) {
        const previousRelativePath = currentUser.photo
          .replace(/^\/+/, '')
          .replace(/^api\//, '');
        const previousFilePath = join(process.cwd(), previousRelativePath);
        await unlink(previousFilePath).catch(() => null);
      }
    }

    const updatedUser = await this.userRepository.save({
      ...currentUser,
      ...payload,
    });
    return this.toProfileResponse(updatedUser);
  }
  async updateUser(
    id: number,
    data: UpdateUserDto,
    photo?: Express.Multer.File,
  ): Promise<ProfileResponseDto> {
    const currentUser = await this.getUserById(id);
    const payload: Partial<User> = {};

    if (typeof data.firstName === 'string') payload.firstName = data.firstName;
    if (typeof data.lastName === 'string') payload.lastName = data.lastName;
    if (typeof data.patronimic === 'string')
      payload.patronimic = data.patronimic;
    if (typeof data.login === 'string') payload.login = data.login;
    if (Array.isArray(data.role)) payload.role = data.role.map(Number);
    if (typeof data.isActive === 'boolean') payload.isActive = data.isActive;
    if (typeof data.isDeleted === 'boolean') payload.isDeleted = data.isDeleted;
    if (typeof data.isBlocked === 'boolean') payload.isBlocked = data.isBlocked;
    if (typeof data.phone === 'string') payload.phone = data.phone;
    if (typeof data.email === 'string') {
      const existingUserByEmail = await this.userRepository.findOne({
        where: { email: data.email },
      });
      if (existingUserByEmail && existingUserByEmail.id !== id) {
        throw new BadRequestException(
          'Пользователь с таким email уже существует',
        );
      }
      payload.email = data.email;
    }

    if (photo) {
      payload.photo = await this.saveAvatarToPublicUrl(photo);

      if (currentUser.photo?.startsWith('/api/uploads/avatars/')) {
        const previousRelativePath = currentUser.photo
          .replace(/^\/+/, '')
          .replace(/^api\//, '');
        const previousFilePath = join(process.cwd(), previousRelativePath);
        await unlink(previousFilePath).catch(() => null);
      }
    }

    const updatedUser = await this.userRepository.save({
      ...currentUser,
      ...payload,
    });
    return this.toProfileResponse(updatedUser);
  }

  async deleteUser(id: number) {
    const user = await this.getUserById(id);
    await this.userRepository.remove(user);
    return { message: `Пользователь с id=${id} удален` };
  }
}
