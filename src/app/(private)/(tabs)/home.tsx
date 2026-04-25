import HomeView from "@/viewModels/Home/Home.view";
import { useHomeViewModel } from "@/viewModels/Home/useHome.viewModel";
import React from "react";

const Home: React.FC = () => {
  const viewModel = useHomeViewModel();

  return <HomeView {...viewModel} />;
};

export default Home;
