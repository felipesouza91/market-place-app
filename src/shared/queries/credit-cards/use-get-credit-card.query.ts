import { getCreditCard } from "@/shared/services/credit-card.service";
import { useQuery } from "@tanstack/react-query";

export const useGetCreditCardsQuery = () => {
  const query = useQuery({
    queryFn: getCreditCard,
    queryKey: ["credit-cards"],
    staleTime: 1000 * 60 * 5,
  });
  return query;
};
