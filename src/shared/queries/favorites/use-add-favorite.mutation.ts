import { addToFavorites } from "@/shared/services/favorites.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Toast } from "toastify-react-native";

export const useAddFavorite = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: addToFavorites,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["favorites"] });
      Toast.success("Produto adicionado aos favoritos", "bottom");
    },
    onError: (error) => {
      Toast.error(
        error.message ?? "Falha ao adicionar produtos nos favoritos",
        "bottom",
      );
    },
  });
  return mutation;
};
