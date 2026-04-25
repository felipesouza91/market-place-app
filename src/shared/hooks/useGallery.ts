import * as ImagePicker from "expo-image-picker";
import { ImagePickerOptions } from "expo-image-picker";
import { useCallback, useState } from "react";
import { Alert, Linking } from "react-native";
import { Toast } from "toastify-react-native";
export const useGallery = (pickerOptions: ImagePickerOptions) => {
  const [isLoading, setIsLoading] = useState(false);

  const requestGalleryPermission = useCallback(async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      const currentStatus = status === "granted";
      if (!currentStatus) {
        Alert.alert(
          "Permissão negada!",
          "Precisamos de permissão para acessar sua galeria de fotos",
          [
            { text: "Cancelar", style: "cancel" },
            {
              text: "Abrir Configurações",
              onPress: () => {
                Linking.openSettings();
              },
            },
          ],
        );

        Toast.error("Precisamos da permissão para acessar a galery", "top");
      }
      return currentStatus;
    } catch (error) {
      Toast.error("Erro ao solicitarmos permissão da galeria", "top");

      return false;
    }
  }, []);

  const openGalery = useCallback(async () => {
    setIsLoading(true);
    try {
      const hasPermission = await requestGalleryPermission();
      if (!hasPermission) return null;
      const result = await ImagePicker.launchImageLibraryAsync(pickerOptions);
      if (!result.canceled && result.assets && result.assets.length > 0) {
        Toast.success("Imagem selecionada com sucesso", "top");

        return result.assets[0].uri;
      }
      return null;
    } catch (error) {
      Toast.error("Erro ao abrir galeria", "top");

      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { openGalery, isLoading };
};
