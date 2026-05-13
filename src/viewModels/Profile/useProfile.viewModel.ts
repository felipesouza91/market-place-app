import { useAppModal } from "@/shared/hooks/useAppModal";
import { useImage } from "@/shared/hooks/useImage";
import { useUpdateProfile } from "@/shared/queries/auth/use-update-profile.mutation";
import { useUploadAvatarMutation } from "@/shared/queries/auth/user-upload-avatar.mutation";
import { useCartStore } from "@/shared/stores/cart-store";
import { useUserStore } from "@/shared/stores/use-store";
import { yupResolver } from "@hookform/resolvers/yup";
import { CameraType } from "expo-image-picker";
import { useForm } from "react-hook-form";
import { ProfileFormData, profileScheme } from "./profile.scheme";

export const useProfile = () => {
  const { user, logout } = useUserStore();
  const { clearCart } = useCartStore();
  const updateProfileMutation = useUpdateProfile();

  const uploadAvatarMutation = useUploadAvatarMutation();

  const { showSelection } = useAppModal();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: yupResolver(profileScheme),
    defaultValues: {
      name: user?.name,
      email: user?.email,
      phone: user?.phone,
      password: undefined,
      newPassword: undefined,
    },
  });

  const { handleSelectImage } = useImage({
    callback: async (uri) => {
      if (uri) {
        await uploadAvatarMutation.mutateAsync(uri);
      }
    },
    cameraType: CameraType.front,
  });

  const handleLogout = () =>
    showSelection({
      title: "Sair",
      message: "Tem certeza que deseja sair da sua conta?",
      options: [
        {
          variant: "primary",
          text: "Continuar logado",
          onPress: () => {},
        },
        {
          variant: "danger",
          onPress: () => {
            clearCart();
            logout();
          },
          text: "Sair",
        },
      ],
    });

  const handleSelectAvatar = async () => {
    await handleSelectImage();
  };

  const validatePassword = (useData: ProfileFormData) => {
    if (!useData.password) return true;
    if (
      useData.password === useData.newPassword &&
      useData.password.length > 0
    ) {
      return false;
    }
    return true;
  };

  const onSubmit = handleSubmit(async (data) => {
    if (!validatePassword(data)) {
      return;
    }

    await updateProfileMutation.mutateAsync(data);
  });

  return {
    user,
    control,
    isSubmitting,
    handleSelectAvatar,
    onSubmit,
    handleLogout,
  };
};
