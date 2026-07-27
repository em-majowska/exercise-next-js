"use client";

import { useCart } from "@/hooks/useCart";

const Cart = () => {
  const { cart, total } = useCart();

  return (
    <div>
      <p>Cart items : {cart.length}</p>
      <p>Price : {total}</p>
    </div>
  );
};

export default Cart;
