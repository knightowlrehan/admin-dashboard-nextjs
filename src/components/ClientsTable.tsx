import type { Client, ClientStatus } from "@/lib/data";

const statusStyles: Record<ClientStatus, string> = {
  active:   "bg-green-100 text-green-700",
  inactive: "bg-red-100 text-red-600",
  pending:  "bg-amber-100 text-amber-700",
};

export default function ClientsTable({ clients }: { clients: Client[] }) {
  if (clients.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white py-16 text-center">
        <p className="text-gray-400 text-sm">No clients found.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Company</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {clients.map((client) => (
            <tr key={client.id} className="hover:bg-gray-50 transition-colors duration-200">
              <td className="px-4 py-3 font-medium text-gray-900">{client.name}</td>
              <td className="px-4 py-3 text-gray-500">{client.email}</td>
              <td className="px-4 py-3 text-gray-600">{client.company}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium capitalize ${statusStyles[client.status]}`}>
                  {client.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
