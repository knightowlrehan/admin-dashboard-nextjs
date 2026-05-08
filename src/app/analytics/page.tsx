import { connectDB } from "@/lib/db";
import ClientModel from "@/lib/models/client.model";
import StatCard from "@/components/StatCard";
import StatusDonutChart from "@/components/StatusDonutChart";
import CompaniesBarChart from "@/components/CompaniesBarChart";
import GrowthLineChart from "@/components/GrowthLineChart";
import RecentActivity from "@/components/RecentActivity";
import FadeIn from "@/components/FadeIn";

export default async function AnalyticsPage() {
  await connectDB();

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [
    total,
    active,
    inactive,
    pending,
    newThisMonth,
    companiesRaw,
    growthRaw,
    recentRaw,
  ] = await Promise.all([
    ClientModel.countDocuments(),
    ClientModel.countDocuments({ status: "active" }),
    ClientModel.countDocuments({ status: "inactive" }),
    ClientModel.countDocuments({ status: "pending" }),
    ClientModel.countDocuments({ createdAt: { $gte: startOfMonth } }),
    ClientModel.aggregate<{ _id: string; count: number }>([
      { $group: { _id: "$company", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]),
    ClientModel.aggregate<{ _id: string; count: number }>([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
    ClientModel.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name status company createdAt")
      .lean(),
  ]);

  const companies = companiesRaw.map((c) => ({
    company: c._id || "Unknown",
    count: c.count,
  }));

  const growthMap = new Map(growthRaw.map((g) => [g._id, g.count]));
  const growthData = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(now.getTime() - (29 - i) * 24 * 60 * 60 * 1000);
    const key = d.toISOString().split("T")[0];
    return {
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      count: growthMap.get(key) ?? 0,
    };
  });

  const recentClients = recentRaw.map((c) => ({
    name: c.name,
    status: c.status as "active" | "inactive" | "pending",
    company: c.company,
    createdAt: (c.createdAt as Date).toISOString(),
  }));

  const activePercent = total > 0 ? Math.round((active / total) * 100) : 0;

  return (
    <div className="space-y-6">
      <FadeIn delay={0}>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Analytics</h1>
          <p className="text-sm text-gray-500 mt-0.5">Overview of all client data</p>
        </div>
      </FadeIn>

      {/* Row 1 — KPI cards */}
      <FadeIn delay={100}>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard title="Total Clients" value={total}    subtitle={`+${newThisMonth} this month`} />
          <StatCard title="Active"        value={active}   subtitle={`${activePercent}% of total`} />
          <StatCard title="Pending"       value={pending}  subtitle="Needs follow-up" />
          <StatCard title="Inactive"      value={inactive} subtitle="Churn indicator" />
        </div>
      </FadeIn>

      {/* Row 2 — Status breakdown + Companies */}
      <FadeIn delay={200}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-black bg-white p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Status Breakdown</h2>
            <StatusDonutChart active={active} inactive={inactive} pending={pending} />
          </div>
          <div className="rounded-lg border border-black bg-white p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Top Companies</h2>
            <CompaniesBarChart data={companies} />
          </div>
        </div>
      </FadeIn>

      {/* Row 3 — Growth chart */}
      <FadeIn delay={300}>
        <div className="rounded-lg border border-black bg-white p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Client Growth — Last 30 Days</h2>
          <GrowthLineChart data={growthData} />
        </div>
      </FadeIn>

      {/* Row 4 — Recent activity */}
      <FadeIn delay={400}>
        <div className="rounded-lg border border-black bg-white p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">Recently Added</h2>
          <RecentActivity clients={recentClients} />
        </div>
      </FadeIn>
    </div>
  );
}
