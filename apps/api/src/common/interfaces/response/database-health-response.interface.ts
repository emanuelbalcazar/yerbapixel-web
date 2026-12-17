export interface DatabaseHealthResponse {
    status: 'ok' | 'error';
    database: 'up' | 'down';
    message: string;
}
