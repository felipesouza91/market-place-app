import { useOneSignal } from "@/shared/hooks/useOneSignal";
import { useLoginMutation } from "@/shared/queries/auth/use-login.mutation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { LoginFormData, loginScheme } from "./login.scheme";

export const useLoginViewModel = () => {
  const { playerId } = useOneSignal();
  const loginMutation = useLoginMutation();
  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: yupResolver(loginScheme),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    await loginMutation.mutateAsync({ ...data, notificationToken: playerId });
  });

  return { control, onSubmit };
};
