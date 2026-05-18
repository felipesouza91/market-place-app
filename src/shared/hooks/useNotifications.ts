import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Linking } from "react-native";
import { localNotificationService } from "../services/local-notification.service";

export const useNotifications = () => {
  useEffect(() => {
    localNotificationService.requestPermissions();
    localNotificationService.setupNotificationChannel();

    const lastResponse = Notifications.getLastNotificationResponse();

    if (lastResponse) {
      const deeplink = lastResponse.notification.request.content.data?.deeplink;

      if (deeplink && typeof deeplink === "string") {
        Linking.openURL(deeplink);
      }
    }

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log(response);
        const deeplink = response.notification.request.content.data?.deeplink;

        if (deeplink && typeof deeplink === "string") {
          Linking.openURL(deeplink);
        }
      },
    );

    return () => subscription.remove();
  }, []);
  return {};
};
