import React from "react";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import AddToCardFooter from "./components/AddToCardFooter";
import CommentItem from "./components/CommentItem";
import EmptyList from "./components/EmptyList";
import Error from "./components/Error";
import Header from "./components/Header";
import ListFooter from "./components/ListFooter";
import Loading from "./components/Loading";
import { useProductViewMode } from "./useProduct.viewModel";

const ProductView: React.FC<ReturnType<typeof useProductViewMode>> = ({
  isLoading,
  productDetail,
  error,
  comments,
  commentsError,
  commentsLoading,
  isRefetching,
  isFetchingNextPage,

  handleEndReched,
  handleRefetch,
  handleAddToCart,
  handleOpenReview,
}) => {
  if (error) {
    return <Error />;
  }
  if (isLoading || !productDetail) {
    return <Loading />;
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <FlatList
        className="px-6"
        contentContainerClassName="pb-7"
        data={comments}
        onEndReached={handleEndReched}
        onRefresh={handleRefetch}
        refreshing={isRefetching}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CommentItem comment={item} />}
        ListHeaderComponent={() => (
          <Header
            productDetails={productDetail}
            onOpenReview={handleOpenReview}
          />
        )}
        ListFooterComponent={<ListFooter isLoadingMore={isFetchingNextPage} />}
        ListEmptyComponent={<EmptyList isLoadingComments={commentsLoading} />}
      />
      <AddToCardFooter
        product={productDetail}
        handleAddToCart={handleAddToCart}
      />
    </SafeAreaView>
  );
};

export default ProductView;
