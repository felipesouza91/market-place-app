import { marketPlaceApiClient } from "../api/market-place";
import {
  CreateCommentRequest,
  UpdateCommentRequest,
} from "../interfaces/http/comment-request";
import {
  CreateCommentResponse,
  GetCommentUserResponse,
  UpdateCommentResponse,
} from "../interfaces/http/comment-response";
import { PaginationResponse } from "../interfaces/http/pagination-response";
import {
  GetProductRequest,
  ProductCategoryResponse,
  ProductCommentsFilter,
} from "../interfaces/http/product-request";

import {
  ProductCategory,
  ProductComment,
  ProductInterface,
} from "../interfaces/product";

export async function getProducts(filters?: GetProductRequest) {
  const { data } = await marketPlaceApiClient.post<
    PaginationResponse<ProductInterface>
  >("/products", filters);
  return data;
}

export async function getProductCategories(): Promise<ProductCategory[]> {
  const { data } = await marketPlaceApiClient.get<ProductCategoryResponse[]>(
    "/products/categories",
  );
  return data;
}

export async function getProductById(id: number): Promise<ProductInterface> {
  const { data } = await marketPlaceApiClient.get<ProductInterface>(
    `/products/${id}`,
  );
  return data;
}

export async function getProductComments({
  productId,
  pagination = { page: 1, perPage: 10 },
}: ProductCommentsFilter): Promise<PaginationResponse<ProductComment>> {
  if (!pagination) {
  }
  const { data } = await marketPlaceApiClient.post<
    PaginationResponse<ProductComment>
  >("/products/comments", {
    productId,
    pagination,
  });
  return data;
}

export async function createComment(
  body: CreateCommentRequest,
): Promise<CreateCommentResponse> {
  const { data } = await marketPlaceApiClient.post<CreateCommentResponse>(
    "/products/create/comments",
    body,
  );
  return data;
}

export async function getUserComment(
  productId: number,
): Promise<GetCommentUserResponse> {
  const { data } = await marketPlaceApiClient.get<GetCommentUserResponse>(
    `/products/${productId}/user-comment`,
  );
  return data;
}

export async function updateUserComment(
  commentId: number,
  body: UpdateCommentRequest,
): Promise<UpdateCommentResponse> {
  const { data } = await marketPlaceApiClient.put<UpdateCommentResponse>(
    `/products/comments/${commentId}`,
    body,
  );
  return data;
}
