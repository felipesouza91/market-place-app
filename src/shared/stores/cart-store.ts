import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { cartService } from "../services/cart.service";

export interface CartProduct {
  id: number;
  name: string;
  price: string;
  quantity: number;
  image?: string;
}

export type OmittedProductCart = Omit<CartProduct, "quantity">;

interface UseCartStoreData {
  products: CartProduct[];
  total: number;

  addProduct: (product: OmittedProductCart) => void;
  removeProduct: (id: number) => void;
  updateQuantity: (params: { productId: number; quantity: number }) => void;
  clearCart: () => void;
  getItemCount: () => number;
}

export const useCartStore = create<UseCartStoreData>()(
  persist(
    (set, get) => ({
      products: [],
      total: 0,
      addProduct: (product) =>
        set((prev) => {
          const { products, total } = cartService.addProductToCart(
            prev.products,
            product,
          );

          return { products, total };
        }),
      clearCart: () => {
        set({ products: [], total: 0 });
      },
      getItemCount: () => {
        return cartService.getItemCount(get().products);
      },
      removeProduct: (id) => {
        set((prev) => {
          const { products, total } = cartService.removeProductFromList(
            prev.products,
            id,
          );
          return { products, total };
        });
      },
      updateQuantity: ({ productId, quantity }) => {
        set((prev) => {
          const { products, total } = cartService.updateProductQuantity({
            productId,
            quantity,
            productList: prev.products,
          });
          return { products, total };
        });
      },
    }),
    {
      name: "marketplace-cart",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
