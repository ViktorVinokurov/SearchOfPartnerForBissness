import { Test, TestingModule } from '@nestjs/testing';
import { ChatService } from './chat.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ChatThread } from './chat-thread.entity';
import { ChatMessage } from './chat-message.entity';
import { Proposal } from 'src/proposals/proposals.entity';

describe('ChatService', () => {
  let service: ChatService;
  let chatThreadRepository: {
    findOne: jest.Mock;
    find: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
  };
  let chatMessageRepository: {
    find: jest.Mock;
    findOne: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
    createQueryBuilder: jest.Mock;
  };
  let proposalRepository: {
    findOne: jest.Mock;
  };

  beforeEach(async () => {
    chatThreadRepository = {
      findOne: jest.fn(),
      find: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    };

    const emptyUnreadQb = () => ({
      innerJoin: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      groupBy: jest.fn().mockReturnThis(),
      addGroupBy: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      getRawMany: jest.fn().mockResolvedValue([]),
    });
    chatMessageRepository = {
      find: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      createQueryBuilder: jest.fn(emptyUnreadQb),
    };

    proposalRepository = {
      findOne: jest.fn(),
    };

    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChatService,
        {
          provide: getRepositoryToken(ChatThread),
          useValue: chatThreadRepository,
        },
        {
          provide: getRepositoryToken(ChatMessage),
          useValue: chatMessageRepository,
        },
        {
          provide: getRepositoryToken(Proposal),
          useValue: proposalRepository,
        },
      ],
    }).compile();

    service = module.get<ChatService>(ChatService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns threads for current user', async () => {
    const userId = 55;
    const expectedThreads = [{ id: 1 }, { id: 2 }];
    chatThreadRepository.find.mockResolvedValue(expectedThreads);

    const result = await service.getMyThreads(userId);

    expect(chatThreadRepository.find).toHaveBeenCalledWith({
      where: [
        { clientUserId: userId },
        { proposal: { idUser: userId } },
      ],
      relations: {
        proposal: {
          user: true,
        },
        clientUser: true,
      },
      order: { updatedAt: 'DESC' },
    });
    expect(result).toEqual(expectedThreads);
  });

  it('returns saved first message with senderUser relation', async () => {
    const createdMessage = { threadId: 10, senderUserId: 2, body: 'hello' };
    const savedMessage = { id: 100, ...createdMessage };
    const fullMessage = {
      ...savedMessage,
      senderUser: { id: 2, firstName: 'Viktor' },
    };

    chatMessageRepository.create.mockReturnValue(createdMessage);
    chatMessageRepository.save.mockResolvedValue(savedMessage);
    chatMessageRepository.findOne.mockResolvedValue(fullMessage);

    const result = await service.sendFirstContactMessage(10, 2, ' hello ');

    expect(chatMessageRepository.findOne).toHaveBeenCalledWith({
      where: { id: 100 },
      select: {
        id: true,
        threadId: true,
        senderUserId: true,
        body: true,
        isRead: true,
        createdAt: true,
        attachmentUrl: true,
        attachmentOriginalName: true,
        attachmentMimeType: true,
        senderUser: {
          id: true,
          firstName: true,
          lastName: true,
          photo: true,
        },
      },
      relations: { senderUser: true },
    });
    expect(result).toEqual({
      ...fullMessage,
      isOutgoing: true,
    });
  });

  it('adds isOutgoing for thread messages', async () => {
    const currentUserId = 2;
    const rawMessages = [
      {
        id: 1,
        body: 'outgoing',
        isRead: true,
        createdAt: new Date(),
        senderUser: {
          id: 2,
          firstName: 'Viktor',
          lastName: 'V',
          photo: 'a.png',
        },
      },
      {
        id: 2,
        body: 'incoming',
        isRead: false,
        createdAt: new Date(),
        senderUser: { id: 5, firstName: 'Alex', lastName: 'A', photo: 'b.png' },
      },
    ];

    chatMessageRepository.find.mockResolvedValue(rawMessages);

    const result = await service.getMyThreadMessages(10, currentUserId);

    expect(chatMessageRepository.find).toHaveBeenCalledWith({
      where: { threadId: 10 },
      relations: {
        senderUser: true,
      },
      select: {
        id: true,
        threadId: true,
        senderUserId: true,
        body: true,
        isRead: true,
        createdAt: true,
        attachmentUrl: true,
        attachmentOriginalName: true,
        attachmentMimeType: true,
        senderUser: { id: true, firstName: true, lastName: true, photo: true },
      },
      order: { createdAt: 'ASC' },
    });

    expect(result[0].isOutgoing).toBe(true);
    expect(result[1].isOutgoing).toBe(false);
  });

  it('aggregates unread summary by thread', async () => {
    const qb = {
      innerJoin: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      groupBy: jest.fn().mockReturnThis(),
      addGroupBy: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      getRawMany: jest.fn().mockResolvedValue([
        { threadId: '10', proposalId: '3', cnt: '2' },
        { threadId: '11', proposalId: '4', cnt: '1' },
      ]),
    };
    chatMessageRepository.createQueryBuilder.mockReturnValue(qb);

    const result = await service.getUnreadSummary(55);

    expect(result.total).toBe(3);
    expect(result.byThread).toEqual([
      { threadId: 10, proposalId: 3, count: 2 },
      { threadId: 11, proposalId: 4, count: 1 },
    ]);
  });
});
