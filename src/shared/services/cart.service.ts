import { CartProduct, OmittedProductCart } from "../stores/cart-store";

export const cartService = {
  findExistingProduct: (productList: CartProduct[], productId: number) =>
    productList.some((value) => value.id === productId),
  addProductToCart: (
    productList: CartProduct[],
    newProduct: OmittedProductCart,
  ) => {
    const existingProduct = cartService.findExistingProduct(
      productList,
      newProduct.id,
    );

    if (existingProduct) {
      const products = productList.map((data) => {
        if (data.id === newProduct.id) {
          return { ...data, quantity: data.quantity + 1 };
        }
        return data;
      });
      const total = cartService.calculateTotal(products);
      return { products, total };
    }
    const products = [...productList, { ...newProduct, quantity: 1 }];
    const total = cartService.calculateTotal(products);

    return {
      products,
      total,
    };
  },
  calculateTotal: (productList: CartProduct[]) => {
    return productList.reduce(
      (total, data) => Number(data.price) * data.quantity + total,
      0,
    );
  },
  removeProductFromList: (productList: CartProduct[], productId: number) => {
    const products = productList.filter((data) => data.id !== productId);
    const total = cartService.calculateTotal(products);
    return { products, total };
  },
  updateProductQuantity: ({
    productId,
    productList,
    quantity,
  }: {
    productList: CartProduct[];
    productId: number;
    quantity: number;
  }) => {
    if (quantity <= 0) {
      return cartService.removeProductFromList(productList, productId);
    }
    const products = productList.map((data) => {
      if (data.id === productId) {
        return { ...data, quantity };
      }
      return data;
    });
    const total = cartService.calculateTotal(products);
    return { products, total };
  },
  getItemCount: (productList: CartProduct[]) => {
    return productList.reduce((total, data) => total + data.quantity, 0);
  },
};
