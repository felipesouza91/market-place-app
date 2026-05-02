export interface PaginationRequest {
  page: number;
  perPage: number;
}

export interface GetProductFilterRequest {
  from?: Date;
  to?: Date;
  categoryIds?: number[];
  searchText?: string;
  minValue?: number;
  maxValue?: number;
}

export interface GetProductSortRequest {
  averageRating: string;
}

export interface GetProductRequest {
  pagination?: PaginationRequest;
  filters?: GetProductFilterRequest;
  sort?: GetProductSortRequest;
}

export interface ProductCategoryResponse {
  id: number;
  name: string;
}

export interface ProductCommentsFilter {
  productId: number;
  pagination?: PaginationRequest;
}
