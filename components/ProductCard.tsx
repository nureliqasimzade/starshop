import Link from "next/link";
import type { Product } from "@/lib/products";
import LikeButton from "./LikeButton";
import Badge from "./ui/Badge";

interface Props {
    product: Product;
}

export default function ProductCard({ product }: Props) {
    return (
        <article className="rounded-2xl bg-slate-800 p-5">

            <Link href={`/products/${product.id}`}>
                <div className="flex h-36 items-center justify-center
                                rounded-xl bg-slate-700 text-6xl">
                    {product.icon}
                </div>
            </Link>

            <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-orange-400">
                    {product.category}
                </p>

                {product.oldPrice > product.price && (
                    <Badge variant="danger">Sale</Badge>
                )}
            </div>

            <h2 className="mt-2 text-xl font-bold text-white">
                {product.name}
            </h2>

            <div className="mt-3 flex items-center gap-3">
                <p className="text-2xl font-bold text-orange-500">
                    ${product.price}
                </p>

                {product.oldPrice > product.price && (
                    <p className="text-slate-500 line-through">
                        ${product.oldPrice}
                    </p>
                )}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                <Link
                    href={`/products/${product.id}`}
                    className="rounded-lg bg-orange-500 px-4 py-2 hover:bg-orange-600"
                >
                    View Details
                </Link>

                <LikeButton />
            </div>

        </article>
    );
}
