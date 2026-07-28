"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TProduct } from "../../types";

const List = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<TProduct[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get("https://dummyjson.com/products");

        setData(data.products);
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
    fetchData();
  }, []);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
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
