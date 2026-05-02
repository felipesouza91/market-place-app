import { UpdateCommentRequest } from "@/shared/interfaces/http/comment-request";
import { updateUserComment } from "@/shared/services/product.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Toast } from "toastify-react-native";

export const useUpdateComment = (productId: number) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({
      commentId,
      data,
    }: {
      commentId: number;
      data: UpdateCommentRequest;
    }) => updateUserComment(commentId, data),
    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({
        queryKey: ["user-comment", productId],
      });
      queryClient.invalidateQueries({
        queryKey: ["product-comments", productId],
      });
      Toast.success(message || "Avaliação atualizada com sucesso", "top");
    },
    onError: ({ message }) => {
      Toast.error(
        message ?? "Erro ao atualizar validação, tente novamente em instantes",
      );
    },
  });
  return mutation;
};
