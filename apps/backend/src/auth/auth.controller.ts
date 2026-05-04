import {
  Body,
  Controller,
  Get,
  ParseFilePipeBuilder,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request, Response } from 'express';
import { AuthDTO } from './dto/auth.dto';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { AuthGuard } from './auth.guard';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body() user: AuthDTO,
    @Res({ passthrough: true }) res: Response,
  ) {
    const authResponse = await this.authService.login(user);
    res.cookie('refreshToken', authResponse.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return { user: authResponse.user, accessToken: authResponse.accessToken };
  }
  @Post('register')
  @UseInterceptors(FileInterceptor('photo'))
  async register(
    @Body() user: CreateUserDto,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({ maxSize: 5 * 1024 * 1024 })
        .addFileTypeValidator({
          fileType: /^(image\/jpeg|image\/png|image\/webp|image\/gif)$/,
        })
        .build({ fileIsRequired: false }),
    )
    photo: Express.Multer.File | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    const registerResponse = await this.authService.register(user, photo);
    res.cookie('refreshToken', registerResponse.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return {
      user: registerResponse.user,
      accessToken: registerResponse.accessToken,
    };
  }
  @Get('profile')
  @UseGuards(AuthGuard)
  getProfile(@Req() req: Request & { user: unknown }) {
    return req.user;
  }
  @Post('logout')
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const refreshTokenCookie = req.cookies?.refreshToken;
    if (refreshTokenCookie) {
      await this.authService.logout(refreshTokenCookie);
    }
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });
    return { ok: true };
  }
  @Post('refresh')
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const refreshTokenCookie = req.cookies?.refreshToken;
    if (!refreshTokenCookie) throw new UnauthorizedException();

    const { accessToken, refreshToken } =
      await this.authService.refresh(refreshTokenCookie);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return { accessToken };
  }
}
