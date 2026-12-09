import { connection } from "next/server";

export default async function SSRPage() {
    await connection();

    const time = new Date().toISOString();

    return (
        <div>
            <h1 className="text-3xl font-bold text-orange-500">Server-Side Rendering</h1>
            <p className="mt-4">Server Time: {time}</p>
        </div>
    );
}
