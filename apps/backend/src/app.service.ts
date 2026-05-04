import { Injectable } from '@nestjs/common';
import type { HealthResponse } from '@search-partner/shared';

@Injectable()
export class AppService {
  getHealth(): HealthResponse {
    return {
      status: 'ok',
      data: [1, 2, 3, 4, 5, 6, 7],
      service: 'backend',
      timestamp: new Date().toISOString(),
    };
  }
}
