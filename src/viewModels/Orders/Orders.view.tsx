import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyList from "./components/EmptyList";
import Error from "./components/Error";
import ListHeader from "./components/ListHeader";
import Loading from "./components/Loading";
import OrderItem from "./components/OrderItem";
import { useOrders } from "./useOrders.viewModel";

const OrdersView: React.FC<ReturnType<typeof useOrders>> = ({
  orders,
  error,
  isLoading,
}) => {
  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <FlatList
        contentContainerClassName="px-[16px] pb-[120px]"
        data={orders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <OrderItem order={item} />}
        ListHeaderComponent={<ListHeader />}
        ListEmptyComponent={<EmptyList />}
      />
    </SafeAreaView>
  );
};

export default OrdersView;
