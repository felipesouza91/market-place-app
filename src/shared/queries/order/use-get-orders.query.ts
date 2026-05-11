import { loadOrders } from "@/shared/services/order.service";
import { useQuery } from "@tanstack/react-query";

export const useGetOrders = () => {
  const query = useQuery({
    queryKey: ["orders"],
    queryFn: loadOrders,
    staleTime: 1000 * 60 * 10,
  });
  return query;
};
