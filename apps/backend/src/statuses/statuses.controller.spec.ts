import { Test, TestingModule } from '@nestjs/testing';
import { StatusesController } from './statuses.controller';
import { StatusesService } from './statuses.service';
import { AuthGuard } from 'src/auth/auth.guard';

describe('StatusesController', () => {
  let controller: StatusesController;

  beforeEach(async () => {
    const moduleRef = Test.createTestingModule({
      controllers: [StatusesController],
      providers: [
        {
          provide: StatusesService,
          useValue: {},
        },
      ],
    });

    moduleRef.overrideGuard(AuthGuard).useValue({
      canActivate: jest.fn().mockReturnValue(true),
    });

    const module: TestingModule = await moduleRef.compile();

    controller = module.get<StatusesController>(StatusesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
