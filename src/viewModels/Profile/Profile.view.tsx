import AppButton from "@/shared/components/AppButton";
import AppInputController from "@/shared/components/AppInputController";
import KeyboardContainer from "@/shared/components/KeyboardContainer";
import { buildImageUrl } from "@/shared/helpers/buildImageUrl";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity } from "react-native";
import Header from "./components/Header";
import { useProfile } from "./useProfile.viewModel";

const ProfileView: React.FC<ReturnType<typeof useProfile>> = ({
  control,
  user,
  isSubmitting,
  onSubmit,
  handleLogout,
  handleSelectAvatar,
}) => {
  return (
    <KeyboardContainer>
      <ScrollView
        className="flex-1 "
        contentContainerClassName="justify-center px-[40px]"
      >
        <Header handleLogout={handleLogout} />
        <TouchableOpacity
          className="mb-8 w-[120px] h-[120px] rounded-[12px] items-center justify-center bg-shape self-center"
          onPress={handleSelectAvatar}
        >
          {user?.avatarUrl ? (
            <Image
              className="w-full h-full rounded-[12px]"
              resizeMode="cover"
              source={{ uri: buildImageUrl(user?.avatarUrl) }}
            />
          ) : (
            <Ionicons name="cloud-upload-outline" size={32} />
          )}
        </TouchableOpacity>
        <Text className="text-base mt-6 font-bold text-gray-500">
          Dados Pessoais
        </Text>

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
          placeholder="mail@exemple.com.br"
        />
        <AppInputController
          leftIcon="lock-closed-outline"
          control={control}
          name="password"
          label="Senha atual"
          placeholder="Sua senha"
          secureTextEntry
        />
        <AppInputController
          leftIcon="lock-closed-outline"
          control={control}
          name="newPassword"
          label="Nova Senha"
          placeholder="Nova Senha"
          secureTextEntry
        />
        <AppButton
          className="mt-6 mb-4"
          onPress={onSubmit}
          isLoading={isSubmitting}
        >
          Atualizar cadastro
        </AppButton>
      </ScrollView>
    </KeyboardContainer>
  );
};

export default ProfileView;
