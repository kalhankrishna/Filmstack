export default function EmptyState({ message, title }: { message: string, title: string }) {
    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="text-center">
                <h2 className="font-bold text-2xl text-gray-700 mb-2">{title}</h2>
                <p className="text-gray-600">{message}</p>
            </div>
        </div>
    );
}