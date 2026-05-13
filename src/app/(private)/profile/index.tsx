import ProfileView from "@/viewModels/Profile/Profile.view";
import { useProfile } from "@/viewModels/Profile/useProfile.viewModel";
import React from "react";

// import { Container } from './styles';

const Profile: React.FC = () => {
  const viewModel = useProfile();
  return <ProfileView {...viewModel} />;
};

export default Profile;
