import { getBaseUrl } from "@/shared/api/market-place";
import { ProductComment } from "@/shared/interfaces/product";
import { useUserStore } from "@/shared/stores/use-store";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, View } from "react-native";

interface CommentItemParams {
  comment: ProductComment;
}

const CommentItem: React.FC<CommentItemParams> = ({ comment }) => {
  const { user } = useUserStore();
  const isCurrentUser = comment.user.id === user?.id;
  return (
    <View className="bg-white p-4 mb-4 rounded-lg shadow-sm">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row flex-1 items-center">
          <View className="flex-row w-8 h-8 rounded-[6px] overflow-hidden bg-gray-200 mr-3 gap-2">
            {comment.user.avatar.url && comment.user.avatar.url !== "" ? (
              <Image
                source={{ uri: `${getBaseUrl()}${comment.user.avatar.url}` }}
                className="w-full h-full"
                resizeMode="cover"
              />
            ) : (
              <View className="w-full h-full items-center justify-center">
                <Ionicons name="person" size={20} color={colors.gray[400]} />
              </View>
            )}
          </View>
          <View className="flex-row items-center flex-1 gap-2">
            <Text className="text-base font-medium text-gray-800">
              {comment.user.name}
            </Text>
            {isCurrentUser && (
              <View className="bg-blue-base px-2 py-1 rounded-full">
                <Text className="text-white text-xs font-bold">Você</Text>
              </View>
            )}
          </View>
        </View>

        <View className="flex-row gap-1 items-center">
          <Ionicons name="star" size={16} color={colors["purple-base"]} />
          <Text className="text-sm font-bold text-gray-600">
            {comment.user.rating.value} /
            <Text className="text-[10px] text-gray-600">5</Text>
          </Text>
        </View>
      </View>
      <Text>{comment.content}</Text>
    </View>
  );
};

export default CommentItem;
