import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ProposalsService } from './proposals.service';
import { Proposal } from './proposals.entity';
import { User } from 'src/users/users.entity';
import { Status } from 'src/statuses/statuses.entity';

describe('ProposalsService', () => {
  let service: ProposalsService;
  let proposalRepository: {
    findOne: jest.Mock;
    update: jest.Mock;
  };
  let statusRepository: {
    findOne: jest.Mock;
  };

  beforeEach(async () => {
    proposalRepository = {
      findOne: jest.fn(),
      update: jest.fn(),
    };
    statusRepository = {
      findOne: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProposalsService,
        {
          provide: getRepositoryToken(Proposal),
          useValue: proposalRepository,
        },
        {
          provide: getRepositoryToken(User),
          useValue: {},
        },
        {
          provide: getRepositoryToken(Status),
          useValue: statusRepository,
        },
      ],
    }).compile();

    service = module.get<ProposalsService>(ProposalsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('updates proposal status by id', async () => {
    statusRepository.findOne.mockResolvedValue({ id: 2 });
    proposalRepository.findOne
      .mockResolvedValueOnce({
        id: 1,
        statusId: 1,
        status: { id: 1, title: 'draft' },
      })
      .mockResolvedValueOnce({
        id: 1,
        statusId: 2,
        status: { id: 2, title: 'published' },
      });
    proposalRepository.update.mockResolvedValue({ affected: 1 });

    const result = await service.updateStatus(1, 2);

    expect(statusRepository.findOne).toHaveBeenCalledWith({
      where: { id: 2 },
    });
    expect(proposalRepository.update).toHaveBeenCalledWith({ id: 1 }, { statusId: 2 });
    expect(result.statusId).toBe(2);
  });
});
