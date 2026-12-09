import Link from "next/link";
import { ReactNode } from "react";

const categories = ["Clothes", "Shoes", "Electronics", "Home"];

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr] max-w-6xl w-screen">
      <aside className="h-fit rounded-xl bg-slate-800 p-5">
        <h2 className="mb-5 text-xl font-bold text-orange-500">Categories</h2>

        <div className="flex flex-col gap-4 text-white">
          <Link href="/products" className="hover:text-orange-400">
            All Products
          </Link>

          {categories.map((category) => (
            <Link
              key={category}
              href={{
                pathname: "/products",
                query: { category },
              }}
              className="hover:text-orange-400"
            >
              {category}
            </Link>
          ))}
        </div>
      </aside>

      <section className="min-w-0">{children}</section>
    </div>
  );
}
