import React from "react";
import { Text, View } from "react-native";
import { useAppPriceText } from "./useAppPriceText.viewModel";

interface AppPriceTextViewParams extends ReturnType<typeof useAppPriceText> {
  classNameCurrency?: string;
  classNameValue?: string;
}

const AppPriceTextView: React.FC<AppPriceTextViewParams> = ({
  classNameCurrency,
  classNameValue,
  currencySymbol,
  formatPrice,
  value,
  valueText,
}) => {
  return (
    <View className="flex-row items-baseline gap-1">
      <Text className={classNameCurrency ?? "text-sm text-gray-900"}>
        {currencySymbol}
      </Text>
      <Text className={classNameValue ?? "text-2xl font-bold text-gray-900"}>
        {valueText}
      </Text>
    </View>
  );
};

export default AppPriceTextView;
