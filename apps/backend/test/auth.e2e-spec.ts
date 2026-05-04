import { INestApplication, Module } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import cookieParser from 'cookie-parser';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthController } from '../src/auth/auth.controller';
import { AuthService } from '../src/auth/auth.service';
import { AuthGuard } from '../src/auth/auth.guard';

const authServiceMock = {
  login: jest.fn(),
  register: jest.fn(),
  logout: jest.fn(),
  refresh: jest.fn(),
};

@Module({
  imports: [JwtModule.register({ secret: 'test-secret' })],
  controllers: [AuthController],
  providers: [AuthGuard, { provide: AuthService, useValue: authServiceMock }],
})
class TestAuthModule {}

describe('Auth flow (e2e)', () => {
  let app: INestApplication;
  let jwtService: JwtService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [TestAuthModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.use(cookieParser());
    await app.init();

    jwtService = moduleFixture.get(JwtService);

    authServiceMock.login.mockImplementation(async () => ({
      accessToken: await jwtService.signAsync({
        id: 1,
        email: 'user@test.dev',
        phone: '+79999999999',
        role: ['user'],
      }),
      refreshToken: 'refresh-token-1',
    }));

    authServiceMock.refresh.mockImplementation(async (oldToken: string) => ({
      accessToken: await jwtService.signAsync({
        id: 1,
        email: 'user@test.dev',
        phone: '+79999999999',
        role: ['user'],
      }),
      refreshToken:
        oldToken === 'refresh-token-1' ? 'refresh-token-2' : 'refresh-token-3',
    }));

    authServiceMock.logout.mockResolvedValue({ affected: 1 });
  });

  afterEach(async () => {
    jest.clearAllMocks();
    await app.close();
  });

  it('handles login -> refresh -> profile -> logout', async () => {
    const agent = request.agent(app.getHttpServer());

    const loginResponse = await agent
      .post('/auth/login')
      .send({ login: 'user@test.dev', password: 'password123' })
      .expect(201);

    expect(loginResponse.body.accessToken).toEqual(expect.any(String));
    expect(loginResponse.headers['set-cookie']).toBeDefined();
    expect(loginResponse.headers['set-cookie'][0]).toContain(
      'refreshToken=refresh-token-1',
    );

    const refreshResponse = await agent.post('/auth/refresh').expect(201);

    expect(refreshResponse.body.accessToken).toEqual(expect.any(String));
    expect(refreshResponse.headers['set-cookie'][0]).toContain(
      'refreshToken=refresh-token-2',
    );
    expect(authServiceMock.refresh).toHaveBeenCalledWith('refresh-token-1');

    await agent
      .get('/auth/profile')
      .set('Authorization', `Bearer ${refreshResponse.body.accessToken}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toBe(1);
        expect(res.body.email).toBe('user@test.dev');
      });

    const logoutResponse = await agent.post('/auth/logout').expect(201);
    expect(logoutResponse.body).toEqual({ ok: true });
    expect(authServiceMock.logout).toHaveBeenCalledWith('refresh-token-2');
  });

  it('returns 401 for refresh without cookie', async () => {
    await request(app.getHttpServer()).post('/auth/refresh').expect(401);
  });
});
