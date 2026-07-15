import { createComplaint } from "@/actions/complaints";

export default function NewComplaint() {
  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        New Complaint
      </h1>

      <form action={createComplaint} className="space-y-6">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Title
          </label>

          <input
            name="title"
            className="w-full rounded-lg border p-3"
            placeholder="Enter title"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Description
          </label>

          <textarea
            name="description"
            rows={8}
            className="w-full rounded-lg border p-3"
            placeholder="Describe the complaint..."
          />
        </div>

        <button
          className="rounded-lg bg-slate-900 px-6 py-3 text-white"
        >
          Save Complaint
        </button>

      </form>
    </div>
  );
}