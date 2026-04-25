import AppButton from "@/shared/components/AppButton";
import AppInputController from "@/shared/components/AppInputController";
import AuthFormHeader from "@/shared/components/AuthFormHeader";
import KeyboardContainer from "@/shared/components/KeyboardContainer";
import { router } from "expo-router";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { useLoginViewModel } from "./useLogin.viewModel";

// import { Container } from './styles';

const LoginView: React.FC<ReturnType<typeof useLoginViewModel>> = ({
  control,
  onSubmit,
}) => {
  return (
    <KeyboardContainer>
      <ScrollView
        className="flex-1"
        contentContainerClassName="justify-center px-[40px] flex-1"
      >
        <View className="flex-1 items-center ">
          <View className="flex-1 w-full items-center justify-center">
            <AuthFormHeader
              title="Acesse sua conta"
              subtitle="Informe seus email e senha para entrar"
            />
            <AppInputController
              control={control}
              name="email"
              leftIcon="mail-outline"
              label="E-MAIL"
              placeholder="mail@exemple.com.br"
            />
            <AppInputController
              control={control}
              name="password"
              leftIcon="lock-closed-outline"
              label="SENHA"
              placeholder="Sua senha"
              secureTextEntry
            />
            <AppButton className="mt-6" variant="filled" onPress={onSubmit}>
              Entrar
            </AppButton>
          </View>

          <View className="w-full pb-9">
            <Text className="text-base mb-6 text-gray-300">
              Ainda não tem uma conta ?
            </Text>
            <AppButton
              variant="outlined"
              onPress={() => router.push("/(public)/register")}
              rightIcon="arrow-forward-outline"
            >
              Registro
            </AppButton>
          </View>
        </View>
      </ScrollView>
    </KeyboardContainer>
  );
};

export default LoginView;
