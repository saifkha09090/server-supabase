import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-bold text-blue-600">
          MyLanding
        </h1>

        <div className="hidden md:flex space-x-6">
          <Link href="#" className="text-gray-600 hover:text-blue-600">Home</Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600">Features</Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600">Pricing</Link>
          <Link href="#" className="text-gray-600 hover:text-blue-600">Contact</Link>
        </div>

        <div className="flex space-x-3">
          <Link
            href="/login"
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
