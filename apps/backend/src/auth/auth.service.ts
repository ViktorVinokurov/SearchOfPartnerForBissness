import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthDTO } from './dto/auth.dto';
import { UsersService } from 'src/users/users.service';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { AuthResponceDTO } from './dto/auth-responce.dto';
import { PublicUserDto } from './dto/public-user.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { User } from 'src/users/users.entity';
import { Repository } from 'typeorm';
import { RefreshTokentsEntity } from 'src/shared/models/refresh-tokens.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(RefreshTokentsEntity)
    private readonly refreshToken: Repository<RefreshTokentsEntity>,
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(user: AuthDTO) {
    if (!user?.login || !user?.password) {
      throw new BadRequestException('Нужно передать login и password');
    }

    const userAuth = await this.userService.getUserByLoginOrEmail(user.login);
    if (!userAuth) {
      throw new BadRequestException(`Пользователь ${user.login} не найден`);
    }

    const isHash = userAuth.password.startsWith('$2');
    const isPasswordValid = isHash
      ? await bcrypt.compare(user.password, userAuth.password)
      : user.password === userAuth.password;

    if (!isPasswordValid) throw new UnauthorizedException('пароль не верен');
    return this.getTokens(userAuth);
  }
  async register(data: CreateUserDto, photo?: Express.Multer.File) {
    const saveUser = await this.userService.createUser(data, photo);
    return this.getTokens(saveUser);
  }
  private generateSecureToken() {
    return randomBytes(40).toString('base64url');
  }
  async logout(refreshToken: string) {
    return this.refreshToken.delete({ token: refreshToken });
  }
  async getTokens(user: User) {
    const payload = {
      id: user.id,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };

    const refreshToken = new RefreshTokentsEntity();
    refreshToken.token = this.generateSecureToken();
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);
    refreshToken.expires = expires;
    const accessToken = await this.jwtService.signAsync(payload);
    refreshToken.user = user;
    const refreshSaveToken = await refreshToken.save();

    return new AuthResponceDTO(
      accessToken,
      refreshSaveToken.token,
      new PublicUserDto(user),
    );
  }
  async refresh(token: string) {
    const refreshToken = await this.refreshToken.findOne({
      where: { token },
      relations: { user: true },
    });
    if (!refreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    if (refreshToken.expires < new Date()) {
      await this.refreshToken.delete({ token });
      throw new UnauthorizedException('Refresh token expired');
    }
    await this.refreshToken.delete({ token });
    return this.getTokens(refreshToken.user);
  }
  async verifyToken(token: string) {
    return this.jwtService.verifyAsync(token);
  }
  async decodeToken(token: string) {
    return this.jwtService.decode(token);
  }
}
