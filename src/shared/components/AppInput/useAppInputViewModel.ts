import { colors } from "@/styles/colors";
import { useRef, useState } from "react";
import { BlurEvent, FocusEvent, TextInput } from "react-native";

type AppInputViewModelProps = {
  isError?: boolean;
  isDisabled?: boolean;
  error?: string;
  secureTextEntry?: boolean;
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: BlurEvent) => void;
  mask?: (value: string) => void | string;
  onChangeText?: (text: string) => string | void;
  value?: string;
};

export const useAppInputViewModel = ({
  isDisabled,
  isError,
  mask,
  onBlur,
  onFocus,
  value,
  onChangeText,
  secureTextEntry,
}: AppInputViewModelProps) => {
  const [showPassword, setShowPassword] = useState(secureTextEntry);
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handlePasswordToggle = () => {
    setShowPassword((prev) => !prev);
  };

  const handleWrapperPress = () => {
    inputRef.current?.focus();
  };

  const handleFocus = (event: FocusEvent) => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent) => {
    setIsFocused(false);
    onBlur?.(event);
  };

  const getIconColor = () => {
    if (isError) return colors["danger"];
    if (isFocused) return colors["purple-base"];
    if (value) return colors["purple-base"];
    return colors.gray[200];
  };

  const handleChangeText = (text: string) => {
    if (mask) {
      onChangeText?.(mask(text) || "");
    } else {
      onChangeText?.(text);
    }
  };

  return {
    getIconColor,
    handleBlur,
    handleFocus,
    handlePasswordToggle,
    handleWrapperPress,
    showPassword,
    isFocused,
    handleChangeText,
  };
};
