import { useProductCommentsInfiniteQuery } from "@/shared/queries/product/use-product-comments-infinite.query";
import { useProductDetailQuery } from "@/shared/queries/product/use-product-detail.query";
import { localNotificationService } from "@/shared/services/local-notification.service";
import { useBottomSheetStore } from "@/shared/stores/bottomsheet-store";
import { useCartStore } from "@/shared/stores/cart-store";
import { useModalStore } from "@/shared/stores/modal-store";
import { router } from "expo-router";
import { createElement, useEffect } from "react";
import AddToCardSuccessModal from "./components/AddToCardSuccessModal";
import ReviewBottomSheet from "./components/ReviewBottomSheet";

export const useProductViewMode = ({
  productId,
  openFeedbackBottomsheet,
}: {
  openFeedbackBottomsheet?: boolean;
  productId: number;
}) => {
  const {
    data: productDetail,
    isLoading,
    error,
  } = useProductDetailQuery(productId);

  const {
    comments,
    isLoading: commentsLoading,
    hasNextPage,
    fetchNextPage,
    refetch,
    error: commentsError,
    isRefetching,
    isFetchingNextPage,
  } = useProductCommentsInfiniteQuery(productId);

  const { addProduct, products } = useCartStore();
  const { open: openBottomSheet } = useBottomSheetStore();

  const { open, close } = useModalStore();

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleRefetch = () => {
    if (!isRefetching) {
      refetch();
    }
  };

  const handleEndReched = () => {
    handleLoadMore();
  };

  const onContinueShopping = () => {
    router.push("/(private)/(tabs)/home");
    close();
  };

  const onGoToCart = () => {
    router.push("/(private)/(tabs)/cart");
    close();
  };

  const handleAddToCart = () => {
    if (!productDetail) {
      return;
    }

    addProduct({
      id: productDetail.id,
      name: productDetail.name,
      price: productDetail.value,
      image: productDetail.photo,
    });

    localNotificationService.scheduleCardRemider({
      productId: productDetail.id,
      productName: productDetail.name,
      delayInMinuts: 1,
    });

    open(
      createElement(AddToCardSuccessModal, {
        productName: productDetail.name,
        onClose: close,
        onContinueShopping,
        onGoToCart,
      }),
    );
  };

  const handleOpenReview = () => {
    if (!productDetail) {
      return;
    }
    openBottomSheet({
      content: createElement(ReviewBottomSheet, {
        productId: productDetail.id,
      }),
    });
  };

  useEffect(() => {
    if (openFeedbackBottomsheet) {
      handleOpenReview();
    }
  }, [productDetail, openFeedbackBottomsheet]);

  return {
    productDetail,
    isLoading,
    error,
    comments,
    commentsLoading,
    commentsError,
    isRefetching,
    isFetchingNextPage,

    handleRefetch,
    handleEndReched,
    handleAddToCart,
    handleOpenReview,
  };
};
