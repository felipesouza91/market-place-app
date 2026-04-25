import { ReactNode } from "react";
import { create } from "zustand";

interface BottomSheetConfig {
  snapPoints?: string[];
  enablePanDownToClose?: boolean;
}

interface BottomSheetStore {
  isOpenBottomSheet: boolean;
  content: ReactNode | null;
  config: BottomSheetConfig;
  open: (content: { content: ReactNode; config?: BottomSheetConfig }) => void;
  close: () => void;
}

const defaultConfig: BottomSheetConfig = {
  snapPoints: ["80%", "90%"],
  enablePanDownToClose: true,
};

export const useBottomSheetStore = create<BottomSheetStore>((set) => ({
  isOpenBottomSheet: false,
  content: null,
  config: defaultConfig,
  open: ({ content, config }) => {
    set({
      isOpenBottomSheet: true,
      config: {
        ...defaultConfig,
        ...config,
      },
      content,
    });
  },
  close: () =>
    set({
      isOpenBottomSheet: false,
      content: null,
      config: defaultConfig,
    }),
}));
