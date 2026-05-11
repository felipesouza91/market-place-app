import { submitOrder } from "@/shared/services/order.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Toast } from "toastify-react-native";

export const useSubmitOrder = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: submitOrder,
    onSuccess: (response) => {
      console.log(response);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: (error) => {
      console.log(error);
      Toast.error(error.message ?? "Falha ao realizar pedido", "top");
    },
  });
  return mutation;
};
