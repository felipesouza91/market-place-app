import { useCreateComment } from "@/shared/queries/comments/use-create-comment.mutation";
import { useGetUserCommentsQuery } from "@/shared/queries/comments/use-get-user-comment.query";
import { useUpdateComment } from "@/shared/queries/comments/use-update-comment.mutation";
import { useBottomSheetStore } from "@/shared/stores/bottomsheet-store";
import { useEffect, useState } from "react";
import { Toast } from "toastify-react-native";

interface RatingFormInterface {
  id?: number;
  content: string;
  rating: number;
  isEditing: boolean;
}

const initialFormValue: RatingFormInterface = {
  content: "",
  isEditing: false,
  rating: 0,
};

export const useReviewBottomSheet = (productId: number) => {
  const { data: userComment, isLoading: loadingUserComment } =
    useGetUserCommentsQuery(productId);

  const [ratingForm, setRatingForm] =
    useState<RatingFormInterface>(initialFormValue);
  const createCommentMutation = useCreateComment(productId);

  const { close } = useBottomSheetStore();

  const updateCommentMutation = useUpdateComment(productId);

  useEffect(() => {
    if (
      userComment &&
      userComment.comment &&
      userComment.comment.content &&
      userComment.rating
    ) {
      setRatingForm({
        content: userComment.comment.content,
        rating: userComment.rating,
        id: userComment.comment.id,
        isEditing: true,
      });
    } else {
      setRatingForm(initialFormValue);
    }
  }, [userComment]);

  const handleRantingChange = (rating: number) => {
    setRatingForm((prev) => ({ ...prev, rating }));
  };

  const handleContentChange = (content: string) => {
    setRatingForm((prev) => ({ ...prev, content }));
  };

  const handleFormSubmit = async () => {
    if (ratingForm.rating === 0) {
      Toast.warn("Por favor selecione uma nova", "top");
      return;
    }
    if (!ratingForm.content.trim()) {
      Toast.warn("Por favor escreva um comentario", "top");
      return;
    }
    const { isEditing, id, ...formData } = ratingForm;
    if (isEditing && id) {
      await updateCommentMutation.mutateAsync({
        data: { ...formData },
        commentId: id,
      });
    } else {
      await createCommentMutation.mutateAsync({
        ...ratingForm,
        productId,
      });
    }
    close();
  };

  const isLoading =
    createCommentMutation.isPending || updateCommentMutation.isPending;

  return {
    ratingForm,
    isLoading,
    handleRantingChange,
    handleContentChange,
    handleFormSubmit,
  };
};
