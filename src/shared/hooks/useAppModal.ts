import { Ionicons } from "@expo/vector-icons";
import { createElement } from "react";

import SelectionModal, {
  SelectionModalProps,
} from "../components/Modals/SelectionModal";
import SuccessModal, {
  SuccessModalParams,
} from "../components/Modals/SuccessModal";
import { useModalStore } from "../stores/modal-store";
export type SelectionVariant = "primary" | "secondary" | "danger";
export interface SelectionOptions {
  text: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: SelectionVariant;
}

export const useAppModal = () => {
  const { open, close } = useModalStore();

  const showSelection = (config: {
    title: string;
    message?: string;
    options: SelectionOptions[];
  }) => {
    open(
      createElement(SelectionModal, {
        ...config,
        options: config.options.map((item) => ({
          ...item,
          onPress: () => {
            item.onPress();
            close();
          },
        })),
      } as SelectionModalProps),
    );
  };

  const showSuccess = (config: SuccessModalParams) => {
    open(
      createElement(SuccessModal, {
        ...config,
        onButtonPress: () => {
          if (config.onButtonPress) {
            config.onButtonPress();
          }
          close();
        },
      }),
    );
  };

  return { showSelection, showSuccess };
};
