import { useGetOrders } from "@/shared/queries/order/use-get-orders.query";

export const useOrders = () => {
  const { data, error, isLoading } = useGetOrders();
  const orders = data?.orders ?? [];
  return { orders, error, isLoading };
};
