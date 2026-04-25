import LoginView from "@/viewModels/Login/Login.view";
import { useLoginViewModel } from "@/viewModels/Login/useLogin.viewModel";
import React from "react";

// import { Container } from './styles';

const Login: React.FC = () => {
  const props = useLoginViewModel();
  return <LoginView {...props} />;
};

export default Login;
