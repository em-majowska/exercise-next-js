"use client";

import { TProduct } from "@/types";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "./Button";

type Props = {
  id: string;
};

const ProductElement = ({ id }: Props) => {
  const [product, setProduct] = useState<TProduct | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get<TProduct>(
          `https://dummyjson.com/products/${id}`,
        );
        setProduct(data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setError(error.message);
        } else if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("An unexpected error occurred.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (product)
    return (
      <>
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={200}
          height={150}
          className="h-auto"
        />
        <p>Name : {product.title}</p>
        <p>Price : {product.price}</p>
        <Button product={product} />
      </>
    );
};

export default ProductElement;
