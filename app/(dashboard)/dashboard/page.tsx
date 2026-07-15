import StatCard from "@/components/dashboard/StatCard";
import ComplaintTable from "@/components/dashboard/ComplaintTable";
import { getComplaints } from "@/lib/queries";

export default async function DashboardPage() {
  const complaints = (await getComplaints()) as any[];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <p className="mt-2 text-slate-500">
          Monitor and manage customer complaints.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <StatCard title="Total Complaints" value={complaints.length} />
        <StatCard
          title="Open"
          value={complaints.filter(c => c.status === "Open").length}
        />
        <StatCard
          title="Resolved"
          value={complaints.filter(c => c.status === "Resolved").length}
        />
        <StatCard
          title="High Priority"
          value={complaints.filter(c => c.priority === "High").length}
        />
      </div>

      <ComplaintTable complaints={complaints} />
    </div>
  );
}