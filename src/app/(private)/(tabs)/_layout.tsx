import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

const TabsLayout: React.FC = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { height: 110, paddingTop: 16 },
        tabBarActiveTintColor: colors["purple-base"],
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Produtos",
          tabBarIcon: ({ color }) => (
            <Ionicons color={color} name="storefront-outline" size={25} />
          ),
          tabBarLabelStyle: {
            fontSize: 14,
            marginTop: 4,
          },
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Pedidos",
          tabBarIcon: ({ color }) => (
            <Ionicons color={color} name="clipboard-outline" size={25} />
          ),
          tabBarLabelStyle: {
            fontSize: 14,
            marginTop: 4,
          },
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Carrinho",
          tabBarIcon: ({ color }) => (
            <Ionicons color={color} name="cart-outline" size={25} />
          ),
          tabBarLabelStyle: {
            fontSize: 14,
            marginTop: 4,
          },
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
