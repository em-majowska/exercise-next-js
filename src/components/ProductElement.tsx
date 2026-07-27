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
  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  if (product)
    return (
      <>
        <Image
          src={product.thumbnail}
          alt="Product image"
          width={200}
          height={150}
          className="w-l h-auto"
        />
        <p>{product.title}</p>
        <p>{product.price}</p>
        <Button product={product} />
      </>
    );
};

export default ProductElement;
