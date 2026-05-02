import React from "react";
import ReviewBottomSheetView from "./ReviewBottomSheet.view";
import { useReviewBottomSheet } from "./useReviewBottomSheet.viewModel";

interface ReviewBottomSheetViewParams {
  productId: number;
}

const ReviewBottomSheet: React.FC<ReviewBottomSheetViewParams> = ({
  productId,
}) => {
  const props = useReviewBottomSheet(productId);
  return <ReviewBottomSheetView {...props} />;
};

export default ReviewBottomSheet;
