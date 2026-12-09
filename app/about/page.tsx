import DemoCard from "@/components/DemoCard/DemoCard";

export default function AboutPage() {
    return (
        <section>
            <h1 className="mb-5 text-4xl font-bold">
                About StarShop
            </h1>

            <p className="text-slate-400">
                StarShop is a simple online shop project
                built with Next.js and React. Here you can find
                clothes, shoes, electronics and home products.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
                <DemoCard
                    title="Products"
                    description="Different products in 4 categories."
                    number="1K+"
                />

                <DemoCard
                    title="Customers"
                    description="People who shop with us."
                    number="5K+"
                />

                <DemoCard
                    title="Cities"
                    description="We deliver to many cities."
                    number="20+"
                />
            </div>
        </section>
    );
}
