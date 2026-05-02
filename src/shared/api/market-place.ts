import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, { AxiosInstance } from "axios";
import { Platform } from "react-native";
import { useUserStore } from "../stores/use-store";

export const getBaseUrl = () => {
  return Platform.select({
    ios: "http://localhost:3001",
    android: "http://192.168.0.33:3001",
  });
};

export class MarketPlaceApiClient {
  private instance: AxiosInstance;
  private isRefreshing: boolean = false;

  constructor() {
    this.instance = axios.create({ baseURL: getBaseUrl() });
    this.setupInterceptors();
  }

  getInstance() {
    return this.instance;
  }

  private setupInterceptors() {
    this.instance.interceptors.request.use(
      async (config) => {
        const userData = await AsyncStorage.getItem("marketplace-auth");
        if (!userData) {
          return config;
        }
        const {
          state: { token },
        } = JSON.parse(userData);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );
    this.instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        if (
          error.response?.status === 401 &&
          error.response?.data?.message === "Token expirado" &&
          !this.isRefreshing
        ) {
          this.isRefreshing = true;
          try {
            const userData = await AsyncStorage.getItem("marketplace-auth");
            if (!userData) {
              throw new Error("Usuário não autenticado");
            }
            const {
              state: { refreshToken },
            } = JSON.parse(userData);
            if (!refreshToken) {
              throw new Error("Refresh token não encontrado");
            }
            const { data: tokenResponse } = await this.instance.post(
              "/auth/refresh",
              {
                refreshToken,
              },
            );

            const currentUserData = JSON.parse(userData);

            currentUserData.state.token = tokenResponse.token;
            currentUserData.state.refreshToken = tokenResponse.refreshToken;

            await AsyncStorage.setItem(
              "marketplace-auth",
              JSON.stringify(currentUserData),
            );
            originalRequest.headers.Authorization = `Bearer ${tokenResponse.token}`;
            return this.instance(originalRequest);
          } catch (error) {
            this.handleUnauthorized();
            return Promise.reject(
              new Error("Sessão expirada, faça o login novamente"),
            );
          } finally {
            this.isRefreshing = false;
          }
        }
        if (error.response && error.response.data) {
          return Promise.reject(new Error(error.response.data.message));
        } else {
          return Promise.reject(new Error("Falha na requisição"));
        }
      },
    );
  }

  private async handleUnauthorized() {
    const { logout } = useUserStore.getState();
    delete this.instance.defaults.headers.common.Authorization;
    logout();
  }
}

export const marketPlaceApiClient = new MarketPlaceApiClient().getInstance();
