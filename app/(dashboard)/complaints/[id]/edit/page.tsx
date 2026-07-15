import { getComplaintById } from "@/lib/queries";
import { updateComplaint } from "@/actions/updateComplaint";
import { notFound } from "next/navigation";

export default async function EditComplaintPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const complaint = await getComplaintById(Number(id));

  if (!complaint) {
    notFound();
  }

  async function update(formData: FormData) {
    "use server";
    await updateComplaint(complaint.id, formData);
  }

  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        Edit Complaint
      </h1>

      <form action={update} className="space-y-6">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Title
          </label>

          <input
            name="title"
            defaultValue={complaint.title}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Description
          </label>

          <textarea
            name="description"
            defaultValue={complaint.description}
            rows={8}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <button className="rounded-lg bg-slate-900 px-6 py-3 text-white">
          Update Complaint
        </button>

      </form>
    </div>
  );
}