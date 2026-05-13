import { useAppModal } from "@/shared/hooks/useAppModal";
import { updateProfile } from "@/shared/services/auth.service";
import { useUserStore } from "@/shared/stores/use-store";
import { useMutation } from "@tanstack/react-query";
import { Toast } from "toastify-react-native";

export const useUpdateProfile = () => {
  const { updateUser } = useUserStore();
  const { showSuccess } = useAppModal();

  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (response) => {
      updateUser({ ...response.user });
      showSuccess({
        title: "Sucesso",
        message: "Dados cadastrais atualizado com sucesso",
      });
    },
    onError: (error) => {
      Toast.error(
        error.message ?? "Falha ao atualizar os dados do usuario",
        "top",
      );
    },
  });
  return mutation;
};
