"use client";

import { TProduct } from "@/types";
import { createContext, Dispatch } from "react";

type TCartState = { cart: TProduct[]; total: number };
type TCartReducer = {
  cart: TProduct[];
  total: number;
  cartDispatch: Dispatch<TCartAction>;
};

type TCartAction = {
  type: "add_to_cart" | "remove_from_cart";
  payload: TProduct;
};

const cartReducer = (state: TCartState, action: TCartAction): TCartState => {
  const { type, payload } = action;

  switch (type) {
    case "add_to_cart":
      return {
        ...state,
        cart: [...state.cart, payload],
        total: state.total + payload.price,
      };
    case "remove_from_cart":
      return {
        ...state,
        cart: state.cart.filter((p) => p.id !== payload.id),
        total: state.total - payload.price,
      };
  }
};

export const CartContext = createContext<TCartReducer>({
  cart: [],
  total: 0,
  cartDispatch: () => {},
});

export { cartReducer };
