"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  active: number;
  inactive: number;
  pending: number;
};

export default function StatusBarChart({ active, inactive, pending }: Props) {
  const data = [
    { name: "Active",   value: active,   fill: "#16a34a" },
    { name: "Inactive", value: inactive, fill: "#dc2626" },
    { name: "Pending",  value: pending,  fill: "#d97706" },
  ];

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} barSize={48}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: "#6b7280" }} />
        <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: "#6b7280" }} />
        <Tooltip cursor={{ fill: "#f9fafb" }} formatter={(v) => [v, "Clients"]} />
        <Bar dataKey="value" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
