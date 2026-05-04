import { INestApplication, Module, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import cookieParser from 'cookie-parser';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { newDb } from 'pg-mem';
import { AuthModule } from '../src/auth/auth.module';
import { UsersModule } from '../src/users/users.module';
import { User } from '../src/users/users.entity';
import { RefreshTokentsEntity } from '../src/shared/models/refresh-tokens.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      ignoreEnvFile: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres' as const,
        entities: [User, RefreshTokentsEntity],
        synchronize: true,
      }),
      dataSourceFactory: async (options) => {
        const db = newDb({ autoCreateForeignKeyIndices: true });
        db.public.registerFunction({
          name: 'current_database',
          implementation: () => 'test-db',
        });
        db.public.registerFunction({
          name: 'version',
          implementation: () => 'pg-mem',
        });
        const dataSource = await db.adapters.createTypeormDataSource(options);
        return dataSource.initialize();
      },
    }),
    UsersModule,
    AuthModule,
  ],
})
class TestRealAuthModule {}

describe('Auth flow with real DB (e2e)', () => {
  let app: INestApplication;
  let dataSource: DataSource;
  let refreshRepo: Repository<RefreshTokentsEntity>;

  beforeEach(async () => {
    process.env.JWT_SECRET = 'test-secret';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [TestRealAuthModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.use(cookieParser());
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    dataSource = moduleFixture.get(DataSource);
    refreshRepo = moduleFixture.get(getRepositoryToken(RefreshTokentsEntity));
  });

  afterEach(async () => {
    if (app) {
      await app.close();
    }
    if (dataSource?.isInitialized) {
      await dataSource.destroy();
    }
  });

  it('persists, rotates and revokes refresh tokens', async () => {
    const agent = request.agent(app.getHttpServer());

    await agent
      .post('/auth/register')
      .send({
        photo: 'photo.jpg',
        firstName: 'Viktor',
        lastName: 'Ivanov',
        patronimic: 'Ivanovich',
        email: 'viktor@test.dev',
        login: 'viktor_login',
        password: 'strongpass123',
        phone: '+79998887766',
        role: ['user'],
      })
      .expect(201);

    const loginResponse = await agent
      .post('/auth/login')
      .send({ login: 'viktor_login', password: 'strongpass123' })
      .expect(201);

    const accessToken = loginResponse.body.accessToken as string;
    expect(accessToken).toEqual(expect.any(String));

    const loginCookie = loginResponse.headers['set-cookie']?.[0];
    expect(loginCookie).toContain('refreshToken=');
    const firstToken = loginCookie.split('refreshToken=')[1].split(';')[0];
    expect(firstToken.length).toBeGreaterThan(10);

    const inDbAfterLogin = await refreshRepo.findOne({
      where: { token: firstToken },
    });
    expect(inDbAfterLogin).not.toBeNull();

    await agent
      .get('/auth/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.email).toBe('viktor@test.dev');
      });

    const refreshResponse = await agent.post('/auth/refresh').expect(201);
    expect(refreshResponse.body.accessToken).toEqual(expect.any(String));

    const refreshCookie = refreshResponse.headers['set-cookie']?.[0];
    const secondToken = refreshCookie.split('refreshToken=')[1].split(';')[0];
    expect(secondToken).not.toBe(firstToken);

    const oldTokenAfterRotation = await refreshRepo.findOne({
      where: { token: firstToken },
    });
    const newTokenAfterRotation = await refreshRepo.findOne({
      where: { token: secondToken },
    });
    expect(oldTokenAfterRotation).toBeNull();
    expect(newTokenAfterRotation).not.toBeNull();

    await agent.post('/auth/logout').expect(201);

    const tokenAfterLogout = await refreshRepo.findOne({
      where: { token: secondToken },
    });
    expect(tokenAfterLogout).toBeNull();
  });
});
