import CartView from "@/viewModels/Cart/Cart.view";
import { useCartViewModel } from "@/viewModels/Cart/useCart.viewModel";
import React from "react";

// import { Container } from './styles';

const Cart: React.FC = () => {
  const viewModel = useCartViewModel();
  return <CartView {...viewModel} />;
};

export default Cart;
