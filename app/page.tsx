import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6">

        <h1 className="text-2xl font-bold">
          SupportIQ
        </h1>

        <div className="flex gap-4">

          <Link
            href="/login"
            className="rounded-lg border px-5 py-2"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-slate-900 px-5 py-2 text-white"
          >
            Register
          </Link>

        </div>

      </nav>

      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">

        <h1 className="max-w-4xl text-6xl font-bold tracking-tight">

          AI Powered

          <br />

          Complaint Management

        </h1>

        <p className="mt-8 max-w-2xl text-lg text-slate-600">

          Analyze customer complaints using Artificial Intelligence,
          classify priority, detect sentiment and generate suggested
          replies automatically.

        </p>

        <div className="mt-10 flex gap-4">

          <Link
            href="/register"
            className="rounded-lg bg-slate-900 px-7 py-4 text-white"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-lg border px-7 py-4"
          >
            Login
          </Link>

        </div>

      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-3 gap-6 px-6 pb-24">

        <div className="rounded-xl border bg-white p-8">
          <h2 className="text-xl font-semibold">
            AI Analysis
          </h2>

          <p className="mt-3 text-slate-600">
            Automatically classify customer complaints using Gemini AI.
          </p>
        </div>

        <div className="rounded-xl border bg-white p-8">
          <h2 className="text-xl font-semibold">
            Sentiment Detection
          </h2>

          <p className="mt-3 text-slate-600">
            Detect positive, neutral and negative customer sentiment.
          </p>
        </div>

        <div className="rounded-xl border bg-white p-8">
          <h2 className="text-xl font-semibold">
            Smart Dashboard
          </h2>

          <p className="mt-3 text-slate-600">
            Manage complaints using a clean and responsive dashboard.
          </p>
        </div>

      </section>

    </main>
  );
}