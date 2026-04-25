import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { AppButtonVariants, appButtonVariants } from "./button.variants";
interface AppButtonProps extends TouchableOpacityProps, AppButtonVariants {
  rightIcon?: keyof typeof Ionicons.glyphMap;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  children: string;
}

const AppButton: React.FC<AppButtonProps> = ({
  children,
  rightIcon,
  hasIcon,
  leftIcon,
  isDisabled,
  isLoading,
  variant = "filled",
  className,
  ...rest
}) => {
  const styles = appButtonVariants({
    hasIcon: !!rightIcon || !!leftIcon,
    isDisabled,
    isLoading,
    variant,
  });

  const contentColor = variant === "filled" ? "white" : colors["purple-base"];

  return (
    <TouchableOpacity className={styles.base({ className })} {...rest}>
      {isLoading ? (
        <ActivityIndicator size={"small"} color={contentColor} />
      ) : (
        <>
          {leftIcon && (
            <Ionicons name={leftIcon} size={20} color={contentColor} />
          )}
          <Text className={styles.text()}>{children}</Text>
          {rightIcon && (
            <Ionicons name={rightIcon} size={20} color={contentColor} />
          )}
        </>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;
