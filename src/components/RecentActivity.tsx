type RecentClient = {
  name: string;
  status: "active" | "inactive" | "pending";
  company: string;
  createdAt: string;
};

const statusStyles: Record<RecentClient["status"], string> = {
  active:   "bg-green-100 text-green-700",
  inactive: "bg-red-100 text-red-600",
  pending:  "bg-amber-100 text-amber-700",
};

export default function RecentActivity({ clients }: { clients: RecentClient[] }) {
  if (clients.length === 0) {
    return <p className="text-sm text-gray-400 py-6 text-center">No recent activity.</p>;
  }

  return (
    <ul className="divide-y divide-gray-100">
      {clients.map((c, i) => (
        <li key={i} className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm font-medium text-gray-900">{c.name}</p>
            <p className="text-xs text-gray-500">{c.company}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium capitalize ${statusStyles[c.status]}`}>
              {c.status}
            </span>
            <span className="text-xs text-gray-400 tabular-nums">
              {new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
