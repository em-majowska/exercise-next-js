"use client";
import { useCart } from "@/hooks/useCart";
import { TProduct } from "@/types";

type Props = {
  product: TProduct;
};
const Button = ({ product }: Props) => {
  const { cart, cartDispatch } = useCart();
  const isInCart = cart.some((item) => item.id === product.id);

  const addOrRemoveFromCart = () => {
    console.log("click");

    if (isInCart) {
      cartDispatch({ type: "remove_from_cart", payload: product });
    } else {
      cartDispatch({ type: "add_to_cart", payload: product });
    }
  };
  return (
    <button onClick={addOrRemoveFromCart}>
      {isInCart ? "Remove from cart" : "Add to cart"}
    </button>
  );
};

export default Button;
