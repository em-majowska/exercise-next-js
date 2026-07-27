"use client";
import { ReactNode, useReducer } from "react";
import { CartContext, cartReducer } from "../CartContext";

type TCartContextProviderProps = {
  children: ReactNode;
};

export const CartContextProvider = ({
  children,
}: TCartContextProviderProps) => {
  const [cartState, cartDispatch] = useReducer(cartReducer, {
    cart: [],
    total: 0,
  });

  return (
    <CartContext.Provider
      value={{
        cart: cartState.cart,
        total: cartState.total,
        cartDispatch: cartDispatch,
      }}>
      {children}
    </CartContext.Provider>
  );
};
