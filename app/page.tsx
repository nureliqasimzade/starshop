import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="py-20 text-center">
      <span className="rounded-full bg-orange-500/20 px-4 py-2 text-orange-400">
        Big Winter Sale - up to 30% off
      </span>

      <h1 className="mt-8 text-5xl font-bold">
        Everything You Need in <span className="text-orange-500">One Shop</span>
      </h1>

      <p className="mx-auto mt-5 max-w-xl text-slate-400">
        Clothes , shoes , electronics and home products with fast delivery
        and easy returns.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="inline-block rounded-xl bg-orange-500 px-8 py-4 font-semibold hover:bg-orange-600"
        >
          Start Shopping
        </Link>

        <Link
          href="/tasks"
          className="inline-block rounded-xl border border-orange-500 px-8 py-4 font-semibold text-orange-400"
        >
          View Tasks
        </Link>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <Badge>🚚 Fast Delivery</Badge>
        <Badge variant="success">🔒 Secure Payment</Badge>
        <Badge variant="warning">↩️ Easy Returns</Badge>
        <Badge variant="danger">🔥 Hot Deals</Badge>
      </div>

      <div className="mt-12 rounded-2xl bg-slate-800 p-6">
        <h2 className="mb-4 text-2xl font-bold">Button Examples</h2>

        <Button variant="primary">Buy Now</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="danger" size="lg">
          Delete
        </Button>
        <Button variant="outline" size="sm">
          View Details
        </Button>
        <Button disabled variant="primary">
          Sold Out
        </Button>
      </div>

      <div className="mt-12 flex justify-center gap-5 text-slate-400">
        <Link href="/csr">CSR</Link>
        <Link href="/ssr">SSR</Link>
        <Link href="/ssg">SSG</Link>
        <Link href="/isr">ISR</Link>
      </div>
    </section>
  );
}
