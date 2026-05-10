import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CartFooter from "./components/CartFooter";
import CartHeader from "./components/CartHeader";
import EmptyList from "./components/EmptyList";
import ProductCartCard from "./components/ProductCartCard";
import { useCartViewModel } from "./useCart.viewModel";

const CartView: React.FC<ReturnType<typeof useCartViewModel>> = ({
  products,
  handleOpenCardBottomSheet,
  creditCards,
  loadingCreditCard,
}) => {
  return (
    <SafeAreaView className="flex-1">
      <FlatList
        contentContainerClassName="px-6"
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCartCard product={item} />}
        ListHeaderComponent={<CartHeader />}
        ListEmptyComponent={<EmptyList />}
        ListFooterComponent={() =>
          products.length > 0 ? (
            <CartFooter
              openCardBottomSheet={handleOpenCardBottomSheet}
              creditCards={creditCards}
              loadingCreditCard={loadingCreditCard}
            />
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default CartView;
