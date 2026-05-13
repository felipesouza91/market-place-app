import { useCreateCreditCard } from "@/shared/queries/credit-cards/use-create-credit-card.mutation";
import { useBottomSheetStore } from "@/shared/stores/bottomsheet-store";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { CreditCardFromData, creditCardSchema } from "./credit-card.schema";

export type FocusedField = "number" | "name" | "cvv" | "expiry";

const formatExpirationDateFromApi = (
  dateString: string,
  setErro: (message: string) => void,
): string => {
  const [month, year] = dateString.split("/").map(Number);
  if (month < 1 || month > 12) {
    setErro("Mês invalido");
    throw new Error("Mês invalido");
  }
  if (year < 0 || year > 99) {
    setErro("Ano invalido");
    throw new Error("Ano invalido");
  }
  const fullYear = 2000 + year;

  const expirationDate = new Date(fullYear, month, 0).toISOString();
  return expirationDate.split("T")[0];
};

export const useAddCardBottomSheet = () => {
  const createCreditCardMutation = useCreateCreditCard();
  const [focusedField, setFocusedField] = useState<FocusedField | undefined>();
  const { close: closeBottomSheet } = useBottomSheetStore();

  const blurTimeOutRef = useRef<NodeJS.Timeout | null | number>(null);
  const {
    control,
    handleSubmit,
    reset,
    watch,
    clearErrors,
    setError,
    formState: { errors: formErrors },
  } = useForm<CreditCardFromData>({
    resolver: yupResolver(creditCardSchema),
    defaultValues: {
      titularName: "",
      cvv: "",
      expirationDate: "",
      number: "",
    },
  });

  const handleCreateCreditCart = handleSubmit(
    async ({ cvv, expirationDate, number }) => {
      const formattedDate = formatExpirationDateFromApi(
        expirationDate,
        (message: string) => {
          setError("expirationDate", { message });
        },
      );
      await createCreditCardMutation.mutateAsync({
        CVV: Number(cvv),
        expirationDate: formattedDate,
        number: number.replace(/\s/g, ""),
      });
      closeBottomSheet();
    },
  );

  const expirationDateMask = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length < 2) return cleaned;
    const month = cleaned.slice(0, 2);
    const year = cleaned.slice(2, 4);

    if (year.length > 0) return `${month}/${year}`;
    return month;
  };

  const cardNumberMask = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    return cleaned.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  };

  const handleFieldFocus = (field: FocusedField) => {
    if (blurTimeOutRef.current) {
      clearTimeout(blurTimeOutRef.current);
    }
    setFocusedField(field);
  };

  const handleFieldBlur = () => {
    blurTimeOutRef.current = setTimeout(() => {
      setFocusedField(undefined);
    }, 50);
  };
  const isFlipped = focusedField === "cvv";

  const wathedValue = watch();

  return {
    control,
    formErrors,
    isFlipped,
    focusedField,
    cardData: {
      number: wathedValue.number,
      name: wathedValue.titularName,
      expiry: wathedValue.expirationDate,
      cvv: wathedValue.cvv,
    },
    handleCreateCreditCart,
    expirationDateMask,
    cardNumberMask,
    handleFieldFocus,
    handleFieldBlur,
    closeBottomSheet,
  };
};
