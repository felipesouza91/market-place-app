import OrdersView from "@/viewModels/Orders/Orders.view";
import { useOrders } from "@/viewModels/Orders/useOrders.viewModel";
import React from "react";

const Orders: React.FC = () => {
  const props = useOrders();
  return <OrdersView {...props} />;
};

export default Orders;
