import { PublicUserDto } from './public-user.dto';

export class AuthResponceDTO {
  accessToken: string;
  refreshToken: string;
  user: PublicUserDto;

  constructor(accessToken: string, refreshToken: string, user: PublicUserDto) {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.user = user;
  }
}
