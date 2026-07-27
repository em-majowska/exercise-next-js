"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TProduct } from "../../types";

interface ApiError {
  message: string;
  status?: number;
}

const List = () => {
  const [error, setError] = useState<ApiError | null>(null);

  const [data, setData] = useState<TProduct[] | null>(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get("https://dummyjson.com/products");

        setData(data.products);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setError({
            message: error.message,
            status: error.response?.status,
          });
        } else if (error instanceof Error) {
          setError({ message: error.message });
        } else {
          setError({ message: "An unexpected error occurred." });
        }
      }
    };
    fetchData();
  }, []);

  if (error) return <p>{error.message}</p>;
  if (data)
    return (
      <div>
        <div className="flex flex-col">
          {data.map((p, id) => (
            <Link key={id} href={`products/${p.id}`}>
              {p.title}
            </Link>
          ))}
        </div>
      </div>
    );
};

export default List;
