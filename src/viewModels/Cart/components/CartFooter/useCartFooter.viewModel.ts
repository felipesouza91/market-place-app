import { useAppModal } from "@/shared/hooks/useAppModal";
import { CreditCardInterface } from "@/shared/interfaces/credit-card";
import { useSubmitOrder } from "@/shared/queries/order/useSubmitOrder.mutation";
import { localNotificationService } from "@/shared/services/local-notification.service";
import { useCartStore } from "@/shared/stores/cart-store";
import { router } from "expo-router";
import { useState } from "react";

export const useCartFooter = () => {
  const [selectedCreditCard, setSelectedCreditCard] =
    useState<CreditCardInterface | null>(null);

  const createOrderMutation = useSubmitOrder();
  const { showSuccess } = useAppModal();
  const { total, products, clearCart } = useCartStore();

  async function submitOrder() {
    if (!selectedCreditCard) return;

    await createOrderMutation.mutateAsync({
      creditCardId: selectedCreditCard?.id,
      items: products.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    });

    const firstProduct = products[0];

    if (firstProduct) {
      localNotificationService.scheduleFeedbackNotification({
        delayInMinuts: 60,
        productId: firstProduct.id,
        productName: firstProduct.name,
      });
      localNotificationService.clearScheduleCardRemider("CART_REMIDER");
    }
    clearCart();
    showSuccess({
      title: "Sucesso",
      message: "Pedido feito com sucesso",
      buttonText: "Ver pedidos",
      onButtonPress: () => {
        router.push("/orders");
      },
    });
  }

  return {
    total,
    selectedCreditCard,
    setSelectedCreditCard,
    submitOrder,
    isOrderLoading: createOrderMutation.isPending,
  };
};
