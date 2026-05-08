"use client";

import { useEffect, useState } from "react";
import type { Client, ClientStatus } from "@/lib/data";

const statusStyles: Record<ClientStatus, string> = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-red-100 text-red-600",
  pending: "bg-amber-100 text-amber-700",
};

export default function ClientsTable({ clients }: { clients: Client[] }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  if (clients.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white py-16 text-center">
        <p className="text-gray-400 text-sm">No clients found.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-black bg-white overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-black bg-gray-50">
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Name
            </th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Email
            </th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Company
            </th>
            <th className="text-left px-4 py-3 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {clients.map((client, i) => (
            <tr
              key={client.id}
              style={{ transitionDelay: `${i * 100}ms` }}
              className={`transition-all duration-500 ease-out hover:bg-indigo-50
                ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
            >
              <td className="px-4 py-3 font-medium text-gray-900">
                {client.name}
              </td>
              <td className="px-4 py-3 text-gray-500">{client.email}</td>
              <td className="px-4 py-3 text-gray-600">{client.company}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex px-2 py-0.5 rounded text-xs font-medium capitalize ${statusStyles[client.status]}`}
                >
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
