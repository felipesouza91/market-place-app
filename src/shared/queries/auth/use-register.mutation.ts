import { RegisterHttpParam } from "@/shared/interfaces/http/register";
import { register } from "@/shared/services/auth.service";
import { useUserStore } from "@/shared/stores/use-store";
import { useMutation } from "@tanstack/react-query";

interface UserRegisterMutationParams {
  onSuccess?: () => void;
}

export const useRegisterMutation = ({
  onSuccess,
}: UserRegisterMutationParams = {}) => {
  const { setSession } = useUserStore();
  const mutation = useMutation({
    mutationFn: (useData: RegisterHttpParam) => register(useData),
    onSuccess: (data) => {
      setSession(data);
      onSuccess?.();
    },
    onError: (error) => {
      console.error(error);
    },
  });
  return mutation;
};
