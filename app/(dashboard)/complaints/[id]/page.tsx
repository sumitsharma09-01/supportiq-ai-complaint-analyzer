import { getComplaintById } from "@/lib/queries";
import { notFound, redirect } from "next/navigation";
import { deleteComplaint } from "@/actions/deleteComplaint";
import Link from "next/link";

export default async function ComplaintDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const complaint = await getComplaintById(Number(id));

  if (!complaint) {
    notFound();
  }

  async function handleDelete() {
    "use server";

    await deleteComplaint(complaint.id);

    redirect("/dashboard");
  }

  const priorityColor = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  const sentimentColor = {
    Positive: "bg-green-100 text-green-700",
    Neutral: "bg-slate-100 text-slate-700",
    Negative: "bg-red-100 text-red-700",
  };

  const statusColor = {
    Open: "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            {complaint.title}
          </h1>

          <p className="mt-1 text-slate-500">
            Complaint Details
          </p>
        </div>

        <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            statusColor[
              complaint.status as keyof typeof statusColor
            ] ?? "bg-slate-100 text-slate-700"
          }`}
        >
          {complaint.status}
        </span>

      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">

        <h2 className="mb-3 text-lg font-semibold">
          Description
        </h2>

        <p className="leading-7 text-slate-700">
          {complaint.description}
        </p>

      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-lg font-semibold">
          AI Analysis
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <p className="mb-2 text-sm font-medium text-slate-500">
              Category
            </p>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">
              {complaint.category ?? "-"}
            </span>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-500">
              Priority
            </p>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                priorityColor[
                  complaint.priority as keyof typeof priorityColor
                ] ?? "bg-slate-100 text-slate-700"
              }`}
            >
              {complaint.priority ?? "-"}
            </span>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-500">
              Sentiment
            </p>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                sentimentColor[
                  complaint.sentiment as keyof typeof sentimentColor
                ] ?? "bg-slate-100 text-slate-700"
              }`}
            >
              {complaint.sentiment ?? "-"}
            </span>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-slate-500">
              Status
            </p>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                statusColor[
                  complaint.status as keyof typeof statusColor
                ] ?? "bg-slate-100 text-slate-700"
              }`}
            >
              {complaint.status}
            </span>
          </div>

        </div>

        <div className="mt-8">

          <h3 className="mb-2 text-lg font-semibold">
            AI Summary
          </h3>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="leading-7 text-slate-700">
              {complaint.summary || "No summary available."}
            </p>
          </div>

        </div>

        <div className="mt-8">

          <h3 className="mb-2 text-lg font-semibold">
            Suggested Reply
          </h3>

          <div className="rounded-lg bg-blue-50 p-4">
            <p className="leading-7 text-slate-700">
              {complaint.suggested_reply || "No reply generated."}
            </p>
          </div>

        </div>

      </div>

      <div className="flex gap-4">

        <Link
          href={`/complaints/${complaint.id}/edit`}
          className="rounded-lg bg-slate-900 px-6 py-3 font-medium text-white hover:bg-slate-800"
        >
          Edit Complaint
        </Link>

        <form action={handleDelete}>
          <button
            className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700"
          >
            Delete Complaint
          </button>
        </form>

      </div>

    </div>
  );
}