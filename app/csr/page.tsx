"use client";

import { useEffect, useState } from "react";

export default function CSRPage() {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setTime(new Date().toISOString());
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold text-orange-500">Client-Side Rendering</h1>

            <p className="mt-4">
                Browser Time: {time ?? "Loading..."}
            </p>
        </div>
    );
}
