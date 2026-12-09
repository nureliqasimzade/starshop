import BackButton from "@/components/BackButton";
import LikeButton from "@/components/LikeButton";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { getProductById } from "@/lib/products";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;

  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <BackButton />

        <Link href="/products" className="text-orange-400">
          All Products
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 text-slate-400">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <span className="text-white">{product.name}</span>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex min-h-64 items-center justify-center rounded-2xl bg-slate-800 text-9xl">
          {product.icon}
        </div>

        <div>
          <p className="text-orange-400">{product.category}</p>

          <h1 className="mt-3 text-4xl font-bold">{product.name}</h1>

          <div className="mt-5 flex items-center gap-3">
            <p className="text-3xl font-bold text-orange-500">
              ${product.price}
            </p>

            {discount > 0 && (
              <>
                <p className="text-xl text-slate-500 line-through">
                  ${product.oldPrice}
                </p>
                <Badge variant="danger">-{discount}%</Badge>
              </>
            )}
          </div>

          <p className="my-6 text-slate-400">{product.description}</p>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary" size="lg">
              Add to Cart
            </Button>

            <LikeButton />
          </div>
        </div>
      </div>
    </section>
  );
}
