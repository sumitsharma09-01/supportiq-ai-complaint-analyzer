import Link from "next/link";

type Complaint = {
  id: number;
  title: string;
  category: string | null;
  priority: string | null;
  sentiment: string | null;
  status: string;
};

function PriorityBadge(priority: string | null) {
  switch (priority) {
    case "High":
      return (
        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
          High
        </span>
      );

    case "Medium":
      return (
        <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
          Medium
        </span>
      );

    case "Low":
      return (
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          Low
        </span>
      );

    default:
      return (
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          -
        </span>
      );
  }
}

function SentimentBadge(sentiment: string | null) {
  switch (sentiment) {
    case "Positive":
      return (
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          Positive
        </span>
      );

    case "Neutral":
      return (
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          Neutral
        </span>
      );

    case "Negative":
      return (
        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
          Negative
        </span>
      );

    default:
      return (
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          -
        </span>
      );
  }
}

function StatusBadge(status: string) {
  switch (status) {
    case "Resolved":
      return (
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          Resolved
        </span>
      );

    default:
      return (
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          Open
        </span>
      );
  }
}

export default function ComplaintTable({
  complaints,
}: {
  complaints: Complaint[];
}) {
  return (
    <div className="mt-8 overflow-hidden rounded-xl border bg-white shadow-sm">

      <div className="border-b px-6 py-4">
        <h2 className="text-lg font-semibold">
          Recent Complaints
        </h2>
      </div>

      <table className="w-full">

        <thead className="bg-slate-50">

          <tr className="border-b">

            <th className="px-6 py-4 text-left font-semibold">
              Title
            </th>

            <th className="text-left font-semibold">
              Category
            </th>

            <th className="text-left font-semibold">
              Priority
            </th>

            <th className="text-left font-semibold">
              Sentiment
            </th>

            <th className="text-left font-semibold">
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {complaints.map((c) => (
            <tr
              key={c.id}
              className="border-b transition hover:bg-slate-50"
            >
              <td className="px-6 py-4">

                <Link
                  href={`/complaints/${c.id}`}
                  className="font-semibold text-slate-900 hover:text-blue-600"
                >
                  {c.title}
                </Link>

              </td>

              <td>{c.category ?? "-"}</td>

              <td>{PriorityBadge(c.priority)}</td>

              <td>{SentimentBadge(c.sentiment)}</td>

              <td>{StatusBadge(c.status)}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}