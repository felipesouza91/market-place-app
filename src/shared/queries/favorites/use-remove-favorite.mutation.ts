import { removeFavorites } from "@/shared/services/favorites.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Toast } from "toastify-react-native";

export const useRemoveFavorite = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: removeFavorites,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["favorites"] });
      Toast.success("Produto removido dos favoritos", "bottom");
    },
    onError: (error) => {
      Toast.error(
        error.message ?? "Falha ao remover produtos dos favoritos",
        "bottom",
      );
    },
  });
  return mutation;
};
