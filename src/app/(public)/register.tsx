import RegisterView from "@/viewModels/Register/Register.view";
import { useRegisterViewModel } from "@/viewModels/Register/useRegister.viewModel";
import React from "react";

const Register: React.FC = () => {
  const props = useRegisterViewModel();

  return <RegisterView {...props} />;
};

export default Register;
