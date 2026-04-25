import React from "react";
import AppPriceTextView from "./AppPriceText.view";
import { useAppPriceText } from "./useAppPriceText.viewModel";

interface AppPriceTextParams {
  classNameCurrency?: string;
  classNameValue?: string;
  value: number;
}

const AppPriceText: React.FC<AppPriceTextParams> = ({
  value,
  classNameCurrency,
  classNameValue,
}) => {
  const props = useAppPriceText({ value });
  return (
    <AppPriceTextView
      {...props}
      classNameCurrency={classNameCurrency}
      classNameValue={classNameValue}
    />
  );
};

export default AppPriceText;
