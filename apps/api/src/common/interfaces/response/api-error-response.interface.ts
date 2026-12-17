export interface ApiErrorBody {
    statusCode: number;
    message: string | string[];
    error?: string;
    path?: string;
    timestamp?: string;
}

export interface ApiErrorResponse {
    success: false;
    error: ApiErrorBody;
}
