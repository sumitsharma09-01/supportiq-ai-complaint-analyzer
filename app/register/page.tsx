import { register } from "@/actions/register";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="w-full max-w-md rounded-xl border bg-white p-8 shadow-sm">

        <h1 className="mb-2 text-3xl font-bold">
          Create Account
        </h1>

        <p className="mb-8 text-slate-500">
          Register to use SupportIQ
        </p>

        <form action={register} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Name
            </label>

            <input
              name="name"
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <button
            className="w-full rounded-lg bg-slate-900 py-3 text-white"
          >
            Register
          </button>
                  <div className="mt-4 text-center text-sm text-slate-600">
                      Already have an account?{" "}
                   <Link
                       href="/login"
                       className="font-semibold text-blue-600 hover:underline"
                      >
                        Login
                      </Link>
</div>

        </form>

      </div>
    </div>
  );
}