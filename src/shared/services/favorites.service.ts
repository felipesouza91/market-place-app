import { marketPlaceApiClient } from "../api/market-place";
import { CreateFavoriteResponse } from "../interfaces/http/favorite-response";
import { FavoriteProduct } from "../interfaces/product";

export const getFavorites = async (): Promise<FavoriteProduct[]> => {
  const response =
    await marketPlaceApiClient.get<FavoriteProduct[]>("/favorites");
  return response.data;
};

export const addToFavorites = async (productId: number) => {
  const { data } = await marketPlaceApiClient.post<CreateFavoriteResponse>(
    "/favorites",
    { productId },
  );
  return data;
};

export const removeFavorites = async (productId: number) => {
  await marketPlaceApiClient.delete(`/favorites/${productId}`);
};
