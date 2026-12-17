import { Injectable } from '@nestjs/common';
import type { HealthResponse } from '../common/interfaces/index.js';

@Injectable()
export class HealthService {

    getHealth(): HealthResponse {
        return { status: 'ok', message: 'API conectada' };
    }
}
