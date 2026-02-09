import Link from "next/link";
import Navbar from "./Navbar";

export default function Landing() {
  return (
    <>
    {/* <Navbar /> */}
      <section className="bg-gray-50 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              Build your product  
              <span className="text-blue-600"> faster</span>
            </h2>
            <p className="mt-4 text-gray-600 text-lg">
              Modern landing page using Next.js and Tailwind CSS.  
              Clean, fast, and fully responsive.
            </p>

            <div className="mt-6 flex space-x-4">
                <Link href="/login">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Get Started
              </button></Link>
              <Link href="/register">
              <button className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-100">
                Sign Up
              </button></Link>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              className="w-full h-[87.5vh]"
              src="https://illustrations.popsy.co/blue/web-design.svg"
              alt="Hero"
            />
          </div>
        </div>
      </section>
    </>
  );
}
