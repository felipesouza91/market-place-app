import { ImagePickerOptions } from "expo-image-picker";
import { useModalStore } from "../stores/modal-store";
import { useAppModal } from "./useAppModal";
import { useCamera } from "./useCamera";
import { useGallery } from "./useGallery";

interface UseImageParas extends ImagePickerOptions {
  callback: (uri: string | null) => void;
}

export const useImage = ({ callback, ...pickerOptions }: UseImageParas) => {
  const modal = useAppModal();
  const { close } = useModalStore();
  const { openCamera, isLoading: cameraLoading } = useCamera(pickerOptions);
  const { openGalery, isLoading: galleryLoading } = useGallery(pickerOptions);

  const loading = cameraLoading || galleryLoading;

  const handleCallback = (uri: string | null) => {
    close();
    callback(uri);
  };

  const handleSelectImage = async () => {
    modal.showSelection({
      title: "Selecionar foto",
      message: "Escolha uma opção: ",
      options: [
        {
          text: "Galeria",
          icon: "image",
          variant: "primary",
          onPress: async () => {
            const uri = await openGalery();
            handleCallback(uri);
          },
        },
        {
          text: "Câmera",
          icon: "camera",
          variant: "primary",
          onPress: async () => {
            const uri = await openCamera();
            handleCallback(uri);
          },
        },
      ],
    });
  };
  return { handleSelectImage, loading };
};
