import { CreateCreditCardRequest } from "@/shared/interfaces/http/credit-card-request";
import { createCreditCard } from "@/shared/services/credit-card.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Toast } from "toastify-react-native";

export const useCreateCreditCard = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (body: CreateCreditCardRequest) => createCreditCard(body),
    onSuccess: ({ message }) => {
      queryClient.invalidateQueries({
        queryKey: ["credit-cards"],
      });
      Toast.success(message || "Cartão criado com sucesso", "top");
    },
    onError: ({ message }) => {
      Toast.error(
        message ?? "Erro ao enviar validação, tente novamente em instantes",
      );
    },
  });

  return mutation;
};
