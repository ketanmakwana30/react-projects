import { useContext } from "react";
import { DataContext } from "../context/ProductContext";

const Product = () => {
  const data = useContext(DataContext);
  return (
    <section className="min-h-screen bg-black px-[6%] py-20 text-white">
      <p className="mb-6 text-sm tracking-[3px] text-gray-400">OUR PRODUCTS</p>

      <h1 className="max-w-4xl text-5xl font-medium leading-tight md:text-7xl">
        Digital products built for modern businesses.
      </h1>

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl border border-gray-700 p-6 transition duration-300 hover:-translate-y-2 hover:border-white"
          >
            <div className="mb-6 flex h-48 items-center justify-center rounded-xl bg-gray-800 text-5xl transition group-hover:bg-gray-700">
              💻
            </div>

            <p className="text-sm text-gray-400">{product.category}</p>

            <h2 className="mt-2 text-2xl font-semibold">{product.name}</h2>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-lg font-medium">{product.price}</p>

              <button className="rounded-full border border-gray-600 px-4 py-2 text-sm transition hover:bg-white hover:text-black">
                View ↗
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Product;
