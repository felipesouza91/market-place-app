export interface PaginationResponse<T> {
  page: number;
  perPage: number;
  data: T[];
  total: number;
  totalPages: number;
}
