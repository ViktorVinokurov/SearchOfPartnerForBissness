import { Test, TestingModule } from '@nestjs/testing';
import { ProposalsController } from './proposals.controller';
import { ProposalsService } from './proposals.service';
import { AuthGuard } from 'src/auth/auth.guard';

describe('ProposalsController', () => {
  let controller: ProposalsController;

  beforeEach(async () => {
    const moduleRef = Test.createTestingModule({
      controllers: [ProposalsController],
      providers: [
        {
          provide: ProposalsService,
          useValue: {},
        },
      ],
    });

    moduleRef.overrideGuard(AuthGuard).useValue({
      canActivate: jest.fn().mockReturnValue(true),
    });

    const module: TestingModule = await moduleRef.compile();

    controller = module.get<ProposalsController>(ProposalsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
