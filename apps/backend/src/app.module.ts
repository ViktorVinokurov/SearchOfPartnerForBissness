import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { ProposalsModule } from './proposals/proposals.module';
import { CategoryModule } from './category/category.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { RolesModule } from './roles/roles.module';
import { StatusesModule } from './statuses/statuses.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    UsersModule,
    AuthModule,
    ChatModule,
    ProposalsModule,
    CategoryModule,
    RolesModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: '127.0.01',
      port: 5432,
      username: 'viktorv',
      password: '',
      database: 'searchOfPartners',
      autoLoadEntities: true,
      synchronize: true,
    }),
    StatusesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
