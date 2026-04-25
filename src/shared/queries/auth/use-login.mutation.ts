import { LoginHttpParam } from "@/shared/interfaces/http/login";
import { login } from "@/shared/services/auth.service";
import { useUserStore } from "@/shared/stores/use-store";
import { useMutation } from "@tanstack/react-query";

export const useLoginMutation = () => {
  const { setSession, updateTokens } = useUserStore();
  const mutation = useMutation({
    mutationFn: (userData: LoginHttpParam) => login(userData),
    onSuccess: (data) => {
      setSession(data);
      updateTokens(data);
    },
    onError: (error) => {
      console.error(error);
    },
  });
  return mutation;
};
