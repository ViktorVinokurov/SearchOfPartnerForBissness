export interface HealthResponse {
  status: 'ok';
  data: number[];
  service: string;
  timestamp: string;
}
