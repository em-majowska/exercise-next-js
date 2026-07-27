import { Dispatch, SetStateAction } from "react";

export type TSetState<T> = Dispatch<SetStateAction<T>>;

export type TProduct = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};
