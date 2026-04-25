import React from "react";
import FilterView from "./Filter.view";
import { useFilterViewModel } from "./useFilter.viewModel";

const Filter: React.FC = () => {
  const props = useFilterViewModel();
  return <FilterView {...props} />;
};

export default Filter;
