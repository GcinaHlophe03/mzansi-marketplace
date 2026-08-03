export type ApiResponse<T> = {
  success: boolean;
  message: string;
  errors: string[] | null;
  data: T;
};