import React from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from "react-native-safe-area-context";

interface KeyboardContainerProps {
  children: React.ReactNode;
}

const KeyboardContainer: React.FC<KeyboardContainerProps> = ({ children }) => {
  return (
    <SafeAreaView className="flex-1">
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flex: 1 }}
        className="flex-1"
      >
        <View className="flex-1">{children}</View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default KeyboardContainer;
