import clsx from "clsx";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { FocusedField } from "../../useAddCardBottomSheet.viewModel";
import { useCreditCard } from "./useCreditCard.viewModel";
const PURPLE_GRADIENT: readonly [string, string, string] = [
  "#5b3a8f",
  "#6b5ca5",
  "#7b6cb5",
];

interface CreditCardViewParams extends ReturnType<typeof useCreditCard> {
  focusedField?: FocusedField;
  creditCard: { number: string; name: string; expiry: string; cvv: string };
}

const CreditCardView: React.FC<CreditCardViewParams> = ({
  focusedField,
  backAnimatedStyle,
  frontAnimatedStyle,
  creditCard,
  formatCardNumber,
}) => {
  return (
    <Animated.View className="h-[192px]">
      <Animated.View
        style={[
          frontAnimatedStyle,
          {
            position: "absolute",
            width: "100%",
            height: 192,
            backfaceVisibility: "hidden",
          },
        ]}
      >
        <LinearGradient
          colors={PURPLE_GRADIENT}
          start={{ x: 0, y: 0.5 }}
          style={{ flex: 1, borderRadius: 16, padding: 20 }}
        >
          <View className="flex-row justify-between items-center mb-4">
            <View className="w-12 h-8 bg-yellow-400 rounded-md"></View>
          </View>
          <View
            className={clsx("py-2 px-1 rounded-lg mb-6", {
              "bg-white/20": focusedField === "number",
            })}
          >
            <Text className="text-white text-lg tracking-widest text-center">
              {formatCardNumber(creditCard.number)}
            </Text>
          </View>
          <View className="flex-row justify-between items-end">
            <View
              className={clsx("flex-1 py-2 px-2 rounded-lg", {
                "bg-white/20": focusedField === "name",
              })}
            >
              <Text className="text-white text-sm font-bold uppercase">
                PORTADOR
              </Text>
              <Text className="text-white text-sm font-bold uppercase">
                {creditCard.name.length > 0
                  ? creditCard.name
                  : "NOME DO TITULAR"}
              </Text>
            </View>
            <View
              className={clsx("py-2 px-2 rounded-lg", {
                "bg-white/20": focusedField === "expiry",
              })}
            >
              <Text className="text-white text-xs font-semibold uppercase">
                VÁLIDO ATÉ
              </Text>
              <Text className="text-white text-sm font-bold">
                {creditCard.expiry.length > 0 ? creditCard.expiry : "MM/AA"}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>
      <Animated.View
        style={[
          backAnimatedStyle,
          {
            position: "absolute",
            width: "100%",
            height: 192,
            backfaceVisibility: "hidden",
          },
        ]}
      >
        <LinearGradient
          colors={PURPLE_GRADIENT}
          start={{ x: 0, y: 0.5 }}
          style={{ flex: 1, borderRadius: 16 }}
        >
          <View className="h-[40px] bg-black w-full mt-[20px]" />
          <View className="flex-1 justify-center items-end px-5">
            <View className="w-24 gap-2">
              <Text className="text-xs font-semibold text-white">CVV</Text>
              <View
                className={clsx("bg-white p-2  rounded justify-center", {
                  "bg-blue-100": focusedField === "cvv",
                })}
              >
                <Text>{creditCard.cvv || "..."}</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
};

export default CreditCardView;
