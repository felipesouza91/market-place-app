import { colors } from "@/styles/colors";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

interface ScheduleProductData {
  productName: string;
  productId: number;
  delayInMinuts: number;
}
const DEEP_LINK = "market-place-app://";
const DEAFULT_CHANNEL = "default";

const NOTIFICATIONS_IDS = {
  CART_REMIDER: "cart_reminder",
  PURCHASE_FEEDBACK: "purchase-feedback",
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldShowBanner: true,
    shouldSetBadge: false,
    shouldShowList: true,
  }),
});

const setupNotificationChannel = async () => {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(DEAFULT_CHANNEL, {
      name: "Notificações do marketplace",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: colors["purple-base"],
    });
  }
};

async function requestPermissions(): Promise<boolean> {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  return finalStatus === "granted";
}

async function scheduleCardRemider({
  delayInMinuts,
  productId,
  productName,
}: ScheduleProductData) {
  const hasPermission = await requestPermissions();
  if (!hasPermission) return;
  await Notifications.scheduleNotificationAsync({
    identifier: NOTIFICATIONS_IDS.CART_REMIDER,
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: delayInMinuts * 60,
    },
    content: {
      title: "Você esqueceu algo no carrinho!",
      body: `O produto "${productName}" esta esperando por você. Finalize sua compra agora`,
      data: {
        type: "cart_redminder",
        productId: productId.toString(),
        deeplink: `${DEEP_LINK}cart`,
      },
    },
  });
}

async function scheduleFeedbackNotification({
  delayInMinuts,
  productId,
  productName,
}: ScheduleProductData) {
  const hasPermission = await requestPermissions();
  if (!hasPermission) return;

  await Notifications.scheduleNotificationAsync({
    identifier: `${NOTIFICATIONS_IDS.PURCHASE_FEEDBACK}-${productId}`,
    content: {
      title: "Como foi sua compra ?",
      body: `Você realizou o pedido do produto "${productName}". Envie um feedback do que achou do produto`,
      data: {
        type: "pushase_feedback",
        productId: productId.toString(),
        deeplink: `${DEEP_LINK}product/${productId}?openFeedbackBottomsheet=true`,
      },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: delayInMinuts * 60,
    },
  });
}

async function clearScheduleCardRemider(value: keyof typeof NOTIFICATIONS_IDS) {
  try {
    await Notifications.cancelScheduledNotificationAsync(value);
  } catch (error) {
    console.log("Cancel Schedule notification: " + JSON.stringify(error));
  }
}

export const localNotificationService = {
  scheduleCardRemider,
  requestPermissions,
  scheduleFeedbackNotification,
  setupNotificationChannel,
  clearScheduleCardRemider,
};
