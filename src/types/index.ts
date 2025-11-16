export interface RequestWithUser extends Express.Request {
    user?: {
        id: string;
        email: string;
    };
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}