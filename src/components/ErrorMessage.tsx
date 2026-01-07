import { useNavigate } from "react-router-dom";

export default function ErrorMessage({ message }: { message: string }) {
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="flex flex-col items-center">
                <h2 className="font-bold text-2xl text-red-600 mb-2">Error</h2>
                <p className="text-gray-700 mb-2">{message}</p>
                <button 
                onClick={() => navigate(-1)} 
                className="flex text-blue-500 items-center hover:underline mb-4 cursor-pointer bg-transparent border-none"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="size-4 mt-0.5">
                        <path fillRule="evenodd" d="M14 8a.75.75 0 0 1-.75.75H4.56l1.22 1.22a.75.75 0 1 1-1.06 1.06l-2.5-2.5a.75.75 0 0 1 0-1.06l2.5-2.5a.75.75 0 0 1 1.06 1.06L4.56 7.25h8.69A.75.75 0 0 1 14 8Z" clipRule="evenodd" />
                    </svg>
                    Back
                </button>
            </div>
        </div>
    );
}