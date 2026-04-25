import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { AppInputVariants, appInputVariants } from "./input.variants";
import { useAppInputViewModel } from "./useAppInputViewModel";

export interface AppInputProps extends TextInputProps, AppInputVariants {
  label?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  containerClassName?: string;
  mask?: (value: string) => void | string;
  error?: string;
}

const AppInput: React.FC<AppInputProps> = ({
  label,
  leftIcon,
  containerClassName,
  value,
  isDisabled,
  secureTextEntry = false,
  onBlur,
  onFocus,
  onChangeText,
  error,
  mask,
  ...textInputProps
}) => {
  const {
    getIconColor,
    handleBlur,
    handleFocus,
    handlePasswordToggle,
    handleWrapperPress,
    showPassword,
    handleChangeText,
    isFocused,
  } = useAppInputViewModel({
    isDisabled,
    isError: !!error,
    mask,
    onBlur,
    onFocus,
    value,
    onChangeText,
    secureTextEntry,
  });

  const styles = appInputVariants({
    isFocused,
    isDisabled,
    isError: !!error,
  });

  return (
    <View className={styles.container({ className: containerClassName })}>
      {label && <Text className={styles.label()}>{label}</Text>}
      <Pressable className={styles.wrapper()}>
        {leftIcon && (
          <Ionicons color={getIconColor()} size={22} name={leftIcon} />
        )}
        <TextInput
          className={styles.input()}
          {...textInputProps}
          onBlur={handleBlur}
          onFocus={handleFocus}
          onChangeText={handleChangeText}
          value={value}
          secureTextEntry={showPassword}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={handlePasswordToggle} activeOpacity={0.7}>
            <Ionicons
              size={22}
              name={showPassword ? "eye-outline" : "eye-off-outline"}
            />
          </TouchableOpacity>
        )}
      </Pressable>
      {error && (
        <Text className={styles.error()}>
          <Ionicons name="alert-circle-outline" className="ml-2" /> {error}
        </Text>
      )}
    </View>
  );
};

export default AppInput;
