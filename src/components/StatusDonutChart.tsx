"use client";

import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from "recharts";

type Props = {
  active: number;
  inactive: number;
  pending: number;
};

export default function StatusDonutChart({ active, inactive, pending }: Props) {
  const data = [
    { name: "Active",   value: active,   fill: "#16a34a" },
    { name: "Inactive", value: inactive, fill: "#dc2626" },
    { name: "Pending",  value: pending,  fill: "#d97706" },
  ].filter((d) => d.value > 0);

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={70}
          outerRadius={110}
          paddingAngle={3}
          dataKey="value"
        />
        <Tooltip formatter={(value) => [value, "Clients"]} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
