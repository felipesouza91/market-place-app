import Constants from "expo-constants";
import { Platform } from "react-native";
import { getBaseUrl } from "../api/market-place";

export const buildImageUrl = (originalUrl: string) => {
  if (Constants.expoConfig?.extra?.isProduction) {
    return originalUrl;
  }

  if (!originalUrl.includes("http://")) {
    return getBaseUrl() + originalUrl;
  }

  return Platform.select({
    android: originalUrl.replace("http://localhost:3001", getBaseUrl()!),
    ios: originalUrl,
  });
};
