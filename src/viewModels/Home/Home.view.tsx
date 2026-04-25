import { colors } from "@/styles/colors";
import React from "react";
import { FlatList, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import { RenderHeader } from "./components/RenderHeader";
import { useHomeViewModel } from "./useHome.viewModel";

const HomeView: React.FC<ReturnType<typeof useHomeViewModel>> = ({
  products,
  handleEnReached,
  handleRefresh,
  setSearchInputText,
  hasNextPage,
  isLoading,
  isFetchingNextPage,
  isRefetching,
  searchInputText,
}) => {
  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      <FlatList
        data={products}
        numColumns={2}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            colors={[colors["purple-base"]]}
            tintColor={colors["purple-base"]}
            onRefresh={handleRefresh}
          />
        }
        onEndReached={handleEnReached}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
        ListFooterComponent={
          <Footer
            isLoading={hasNextPage && Boolean(isLoading || isFetchingNextPage)}
          />
        }
        ListHeaderComponent={
          <RenderHeader
            searchInputText={searchInputText}
            setSearchInputText={setSearchInputText}
          />
        }
        contentContainerClassName="px-4 pb-[120px]"
      />
    </SafeAreaView>
  );
};

export default HomeView;
