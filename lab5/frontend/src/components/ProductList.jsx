import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const resp = await fetch("https://dummyjson.com/products");

        if (!resp.ok) {
          throw new Error("Products not able to fetch");
        }

        const data = await resp.json();
        console.log(data.products);
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-4">
        Our Products
      </h1>

      {/* Product Count */}
      <p className="text-center text-gray-600 text-lg mb-10">
        Total {products.length} products found
      </p>

      {/* Loading */}
      {loading && (
        <p className="text-center text-blue-500 text-xl">
          Loading products...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-center text-red-500">
          {error}
        </p>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <Product {...item} />
          </div>
        ))}
      </div>

    </div>
  );
};

export default ProductList;