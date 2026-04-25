import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { UserInterface } from "../interfaces/user";

export interface SetSessionParams {
  user: UserInterface;
  token: string;
  refreshToken: string;
}

export interface UpdateTokensParams {
  token: string;
  refreshToken: string;
}

export interface UserStore {
  user: UserInterface | null;
  token: string | null;
  refreshToken: string | null;

  setSession: (sessionData: SetSessionParams) => void;
  logout: () => void;
  updateTokens: (refreshTokenData: UpdateTokensParams) => void;
  updateUser: (user: Partial<UserInterface>) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,

      logout: () => set({ user: null, token: null, refreshToken: null }),
      setSession: (sessionData) => {
        set({ ...sessionData });
      },
      updateTokens: (updateTokensParams) => {
        set({ ...updateTokensParams });
      },
      updateUser: (updateUser) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...updateUser } : null,
        }));
      },
    }),
    {
      name: "marketplace-auth",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
