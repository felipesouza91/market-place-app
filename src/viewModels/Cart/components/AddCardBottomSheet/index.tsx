import React from "react";
import AddCardBottomSheetView from "./AddCardBottomSheet.view";
import { useAddCardBottomSheet } from "./useAddCardBottomSheet.viewModel";

const AddCardBottomSheet: React.FC = () => {
  const props = useAddCardBottomSheet();
  return <AddCardBottomSheetView {...props} />;
};

export default AddCardBottomSheet;
