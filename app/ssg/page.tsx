export default function SSGPage() {
    const time = new Date().toISOString();

    return (
        <div>
            <h1 className="text-3xl font-bold text-orange-500">Static Site Generation</h1>
            <p className="mt-4">Build Time: {time}</p>
        </div>
    );
}
