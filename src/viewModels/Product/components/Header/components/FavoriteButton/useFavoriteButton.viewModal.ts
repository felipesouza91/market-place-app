import { useAddFavorite } from "@/shared/queries/favorites/use-add-favorite.mutation";
import { useGetFavoritesQuery } from "@/shared/queries/favorites/use-get-favorites.query";
import { useRemoveFavorite } from "@/shared/queries/favorites/use-remove-favorite.mutation";
import { useMemo } from "react";

export const useFavoriteButton = (productId: number) => {
  const { data: favorites = [], isLoading: isLoadingFavorites } =
    useGetFavoritesQuery();

  const addFavoriteMutation = useAddFavorite();
  const removeFavoriteMutation = useRemoveFavorite();
  const isFavorite = useMemo(() => {
    return favorites.some((favorite) => favorite.productId === productId);
  }, [favorites, productId]);

  async function handleChangeFavorite() {
    if (isLoadingFavorites) return;
    if (isFavorite) {
      await removeFavoriteMutation.mutateAsync(productId);
    } else {
      await addFavoriteMutation.mutateAsync(productId);
    }
  }

  const loading =
    addFavoriteMutation.isPending ||
    removeFavoriteMutation.isPending ||
    isLoadingFavorites;

  return {
    isFavorite,
    handleChangeFavorite,
    loading,
  };
};
