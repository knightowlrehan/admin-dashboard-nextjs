type Props = {
  title: string;
  value: number;
  color: "indigo" | "green" | "red" | "amber";
};

const colorMap = {
  indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
  green:  "bg-green-50  text-green-600  border-green-100",
  red:    "bg-red-50    text-red-600    border-red-100",
  amber:  "bg-amber-50  text-amber-600  border-amber-100",
};

const valueColor = {
  indigo: "text-indigo-700",
  green:  "text-green-700",
  red:    "text-red-700",
  amber:  "text-amber-700",
};

export default function StatCard({ title, value, color }: Props) {
  return (
    <div className={`rounded-lg border p-5 ${colorMap[color]}`}>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className={`mt-2 text-4xl font-bold tracking-tight ${valueColor[color]}`}>{value}</p>
    </div>
  );
}
