import { CreateCommentRequest } from "@/shared/interfaces/http/comment-request";
import { createComment } from "@/shared/services/product.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Toast } from "toastify-react-native";

export const useCreateComment = (productId: number) => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (data: CreateCommentRequest) => createComment(data),
    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({
        queryKey: ["user-comment", productId],
      });
      queryClient.invalidateQueries({
        queryKey: ["product-comments", productId],
      });
      Toast.success(message || "Avaliação enviada com sucesso", "top");
    },
    onError: ({ message }) => {
      Toast.error(
        message ?? "Erro ao enviar validação, tente novamente em instantes",
      );
    },
  });
  return mutation;
};
