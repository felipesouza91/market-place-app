export interface GetProductPaginationRequest {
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
  pagination?: GetProductPaginationRequest;
  filters?: GetProductFilterRequest;
  sort?: GetProductSortRequest;
}

export interface ProductCategoryResponse {
  id: number;
  name: string;
}
