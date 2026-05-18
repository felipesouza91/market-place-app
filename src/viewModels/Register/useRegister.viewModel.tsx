import { useImage } from "@/shared/hooks/useImage";
import { useOneSignal } from "@/shared/hooks/useOneSignal";
import { useRegisterMutation } from "@/shared/queries/auth/use-register.mutation";
import { useUploadAvatarMutation } from "@/shared/queries/auth/user-upload-avatar.mutation";
import { useUserStore } from "@/shared/stores/use-store";
import { yupResolver } from "@hookform/resolvers/yup";
import { CameraType } from "expo-image-picker";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { RegisterFormData, registerScheme } from "./register.scheme";

export const useRegisterViewModel = () => {
  const { playerId } = useOneSignal();
  const { updateUser, user } = useUserStore();
  const [avatarUri, setAvatarUri] = useState<string | null>();
  const { handleSelectImage } = useImage({
    callback: setAvatarUri,
    cameraType: CameraType.front,
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerScheme),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmaPassword: "",
      phone: "",
    },
  });
  const uploadAvatarMutation = useUploadAvatarMutation();
  const userRegisterMutation = useRegisterMutation({
    onSuccess: async () => {
      if (avatarUri) {
        const data = await uploadAvatarMutation.mutateAsync(avatarUri);
        updateUser({ avatarUrl: data.url });
      }
    },
  });

  const handleSelectAvatar = async () => {
    await handleSelectImage();
  };

  const onSubmit = handleSubmit(async (data) => {
    const { confirmaPassword, ...registerData } = data;
    await userRegisterMutation.mutateAsync({
      ...registerData,
      notificationToken: playerId,
    });
  });

  return { control, onSubmit, errors, handleSelectAvatar, avatarUri };
};
