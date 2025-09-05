import Link from "next/link";
import { Button } from "../components/ui/button";
import "./globals.css";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 via-white to-blue-100 px-6 text-center">
      {/* Big 404 Number */}
      <h1 className="text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-600 drop-shadow-md animate-pulse mb-6">
        404
      </h1>

      {/* Title */}
      <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
        Oops! Page Not Found
      </h2>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-lg mb-10">
        The page you’re looking for doesn’t exist or might have been moved. 
        Let’s get you back on track!
      </p>

      {/* Home Button */}
      <Link href="/">
        <Button
          variant="outline"
          className="px-8 py-3 text-lg rounded-full border-2 border-purple-500 hover:bg-purple-500 hover:text-white transition-all duration-300 shadow-md"
        >
          Return Home
        </Button>
      </Link>
    </div>
  );
}
