import Link from "next/link";
import { getComplaints } from "@/lib/queries";

export default async function ComplaintsPage() {
  const complaints = (await getComplaints()) as any[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">

        <h1 className="text-3xl font-bold">
          Complaints
        </h1>

        <Link
          href="/complaints/new"
          className="rounded-lg bg-slate-900 px-5 py-3 text-white"
        >
          New Complaint
        </Link>

      </div>

      <div className="rounded-xl border bg-white">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-4 text-left">Title</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th></th>

            </tr>

          </thead>

          <tbody>

            {complaints.map((c) => (
              <tr key={c.id} className="border-b">

                <td className="p-4">{c.title}</td>
                <td>{c.category ?? "-"}</td>
                <td>{c.priority ?? "-"}</td>
                <td>{c.status}</td>

                <td>

                  <Link
                    href={`/complaints/${c.id}`}
                    className="text-blue-600"
                  >
                    View
                  </Link>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}