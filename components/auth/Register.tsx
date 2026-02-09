import { signup } from "@/app/(auth)/action";
import Link from "next/link";
import SubmitBtn from "../btn/SubmitBtn";

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        
        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Account
        </h2>

        <form action={signup}>
          <div className="space-y-2">
          <label htmlFor="email" className="block text-sm">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            required
            className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          </div>
          <div className="space-y-2">
          <label htmlFor="password" className="block text-sm">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="Password"
            required
            className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          </div>

<div className="pt-4">
        <SubmitBtn pendingText="Creating account…">Create account</SubmitBtn>
    </div>

          <p className="text-center text-sm text-gray-600 mt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
