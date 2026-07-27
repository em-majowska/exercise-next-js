import { Metadata } from "next";
import { TProduct } from "../../../types";
import ProductElement from "../../../components/ProductElement";

type TProductProps = {
  params: Promise<{ id: string }>;
  product: TProduct;
};

export const metadata: Metadata = {
  title: `Product page`,
};

const ProductIdPage = async ({ params }: TProductProps) => {
  const { id } = await params;

  return (
    <div>
      <h2>ProductIdPage. Id : {id}</h2>
      <ProductElement id={id} />
    </div>
  );
};

export default ProductIdPage;
