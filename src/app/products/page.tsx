import List from "./List";

const ProductsPage = () => {
  return (
    <main>
      <h1 className="text-2xl">Products page</h1>
      <List />

      {/* <div className="flex flex-col">
        {data.map((p, id) => (
          <Link key={id} href={`products/${p.id}`}>
            {p.title}
          </Link>
        ))}
      </div> */}
    </main>
  );
};

export default ProductsPage;
