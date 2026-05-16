import AppButton from "@/shared/components/AppButton";
import AppInputController from "@/shared/components/AppInputController";
import AuthFormHeader from "@/shared/components/AuthFormHeader";
import KeyboardContainer from "@/shared/components/KeyboardContainer";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRegisterViewModel } from "./useRegister.viewModel";

const RegisterView: React.FC<ReturnType<typeof useRegisterViewModel>> = ({
  onSubmit,
  control,
  handleSelectAvatar,
  avatarUri,
}) => {
  return (
    <KeyboardContainer>
      <ScrollView
        className="flex-1 "
        contentContainerClassName="justify-center px-[40px]"
      >
        <AuthFormHeader
          title="Crie sua conta"
          subtitle="Informe seus dados pessoais e de acesso"
        />
        <TouchableOpacity
          className="mb-8 w-[120px] h-[120px] rounded-[12px] items-center justify-center bg-shape self-center"
          onPress={handleSelectAvatar}
        >
          {avatarUri ? (
            <Image
              className="w-full h-full rounded-[12px]"
              resizeMode="cover"
              source={{ uri: avatarUri }}
            />
          ) : (
            <Ionicons name="cloud-upload-outline" size={32} />
          )}
        </TouchableOpacity>
        <AppInputController
          leftIcon="person"
          control={control}
          name="name"
          label="Name"
          placeholder="Seu nome completo"
        />
        <AppInputController
          leftIcon="mail-outline"
          control={control}
          name="phone"
          label="Telefone"
          placeholder="(21) 00000-0000"
        />
        <Text className="text-base mt-6 font-bold text-gray-500">Acesso</Text>
        <AppInputController
          leftIcon="mail-outline"
          control={control}
          name="email"
          label="E-mail"
          placeholder="email@exemple.com.br"
        />
        <AppInputController
          leftIcon="lock-closed-outline"
          control={control}
          name="password"
          label="Senha"
          placeholder="Sua senha"
          secureTextEntry
        />
        <AppInputController
          leftIcon="lock-closed-outline"
          control={control}
          name="confirmaPassword"
          label="Confirmar Senha"
          placeholder="Confirme Senha"
          secureTextEntry
        />
        <AppButton className="mt-6" onPress={onSubmit}>
          Register
        </AppButton>
        <View className="mt-16">
          <Text className="text-base mb-6 text-gray-300">
            Já tem uma conta?
          </Text>
          <AppButton
            variant="outlined"
            onPress={() => router.push("/(public)/login")}
          >
            Login
          </AppButton>
        </View>
      </ScrollView>
    </KeyboardContainer>
  );
};

export default RegisterView;
