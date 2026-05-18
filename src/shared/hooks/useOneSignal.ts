import { useEffect, useState } from "react";
import { Linking } from "react-native";
import { NotificationClickEvent, OneSignal } from "react-native-onesignal";

const ONESIGNAL_APP_ID = process.env.EXPO_PUBLIC_ONESIGNAL_APP_ID;

export const useOneSignal = () => {
  const [playerId, setPlayerId] = useState<string | undefined>(undefined);
  useEffect(() => {
    if (!ONESIGNAL_APP_ID) return;

    OneSignal.Notifications.addEventListener(
      "click",
      (event: NotificationClickEvent) => {
        const url = event.notification.launchURL;
        console.log(url);
        if (url) {
          Linking.openURL(url);
        }
      },
    );

    OneSignal.initialize(ONESIGNAL_APP_ID);

    (async () => {
      const playerId = await OneSignal.User.pushSubscription.getIdAsync();
      if (playerId) {
        setPlayerId(playerId);
      }
    })();
  }, []);

  return { playerId };
};
