import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import type { HealthResponse } from '@search-partner/shared';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return health status', () => {
      const response = appController.getHealth();
      expect(response.status).toBe('ok');
      expect(response.service).toBe('backend');
      expect(typeof response.timestamp).toBe('string');
    });
  });
});
