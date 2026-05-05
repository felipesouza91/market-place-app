import { useCartStore } from "@/shared/stores/cart-store";

export const useProductCartCard = () => {
  const { updateQuantity } = useCartStore();

  const handleIncrement = (productId: number, quantity: number) => {
    updateQuantity({ productId, quantity: quantity + 1 });
  };

  const handleDecrement = (productId: number, quantity: number) => {
    updateQuantity({ productId, quantity: quantity - 1 });
  };
  return { handleIncrement, handleDecrement };
};
