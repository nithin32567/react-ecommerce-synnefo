import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productSlice";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const { products } = useSelector((state) => state.products);

  console.log(products, "======================");

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <main>
        <section className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-10 items-center py-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Minimal essentials for everyday living
            </h1>
            <p className="mt-4 text-gray-600">
              Curated basics crafted with quality materials. Free shipping on
              orders over $50.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#collections"
                className="rounded-md bg-black px-5 py-2.5 text-white text-sm hover:bg-gray-800"
              >
                Shop now
              </a>
              <a
                href="#features"
                className="rounded-md border px-5 py-2.5 text-sm hover:bg-gray-100"
              >
                Learn more
              </a>
            </div>
          </div>
          <div className="aspect-[4/3] w-full rounded-xl bg-gradient-to-tr from-[#121212] ">
            <img src={products[5]?.images?.[0]} alt="product" />
          </div>
        </section>

        <section id="collections" className="bg-gray-50 border-y">
          <div className="mx-auto max-w-7xl px-4 py-12">
            <h2 className="text-xl font-semibold">Featured</h2>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((products) => (
                <ProductCard product={products} key={products.id} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="features"
          className="mx-auto max-w-7xl px-4 py-12 grid md:grid-cols-3 gap-6"
        ></section>
      </main>

      <footer id="contact" className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} ShopSwift</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-800">
              Privacy
            </a>
            <a href="#" className="hover:text-gray-800">
              Terms
            </a>
            <a
              href="mailto:hello@shopswift.dev"
              className="hover:text-gray-800"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
