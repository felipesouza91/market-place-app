import { makertPlaceApiClient } from "../api/market-place";
import {
  GetProductRequest,
  ProductCategoryResponse,
} from "../interfaces/http/product-request";
import { ProductResponse } from "../interfaces/http/product-response";
import { ProductCategory } from "../interfaces/product";

export async function getProducts(filters?: GetProductRequest) {
  const { data } = await makertPlaceApiClient.post<ProductResponse>(
    "/products",
    filters,
  );
  return data;
}

export async function getProductCategories(): Promise<ProductCategory[]> {
  const { data } = await makertPlaceApiClient.get<ProductCategoryResponse[]>(
    "/products/categories",
  );
  return data;
}
