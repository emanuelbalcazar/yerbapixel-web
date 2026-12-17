export interface ApiSuccessResponse<T = unknown> {
    success: true;
    data: T;
    message?: string;
}
