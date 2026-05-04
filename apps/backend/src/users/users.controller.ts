import {
  Body,
  Controller,
  Delete,
  Get,
  ParseFilePipeBuilder,
  Param,
  ParseIntPipe,
  Put,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post()
  @UseGuards(AuthGuard)
  createUser(@Body() data: CreateUserDto) {
    return this.userService.createUser(data);
  }

  @Get()
  @UseGuards(AuthGuard)
  getAllUsers() {
    return this.userService.getAllUsersWithRoles();
  }

  // @Get('with-roles')
  // getAllUsersWithRoles() {
  //   return this.userService.getAllUsersWithRoles();
  // }

  @Get(':id')
  @UseGuards(AuthGuard)
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.getUserById(id);
  }
  @Get()
  getUserByEmail(@Query('email') email: string) {
    return this.userService.getUserByEmail(email);
  }

  @Put('profile/:id')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('photo'))
  updateProfileUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateProfileDto,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({
          maxSize: 5 * 1024 * 1024,
        })
        .addFileTypeValidator({
          fileType: /^(image\/jpeg|image\/png|image\/webp|image\/gif)$/,
        })
        .build({
          fileIsRequired: false,
        }),
    )
    photo?: Express.Multer.File,
  ) {
    return this.userService.updateProfileUser(id, data, photo);
  }
  @Put('/:id')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('photo'))
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateUserDto,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({
          maxSize: 5 * 1024 * 1024,
        })
        .addFileTypeValidator({
          fileType: /^(image\/jpeg|image\/png|image\/webp|image\/gif)$/,
        })
        .build({
          fileIsRequired: false,
        }),
    )
    photo?: Express.Multer.File,
  ) {
    return this.userService.updateUser(id, data, photo);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.deleteUser(id);
  }
}
