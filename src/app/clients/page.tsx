import { Suspense } from "react";
import { connectDB } from "@/lib/db";
import ClientModel from "@/lib/models/client.model";
import ClientsTable from "@/components/ClientsTable";
import StatusFilter from "@/components/StatusFilter";
import FadeIn from "@/components/FadeIn";
import type { Client, ClientStatus } from "@/lib/data";

const VALID_STATUSES = new Set<ClientStatus>(["active", "inactive", "pending"]);

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.status) ? params.status[0] : params.status;
  const status = VALID_STATUSES.has(raw as ClientStatus) ? (raw as ClientStatus) : undefined;

  await connectDB();
  const docs = await ClientModel.find(status ? { status } : {}).select("-__v").lean();

  const clients: Client[] = docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    email: d.email,
    company: d.company,
    status: d.status as ClientStatus,
  }));

  return (
    <div className="space-y-5">
      <FadeIn delay={0}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Clients</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {clients.length} client{clients.length !== 1 ? "s" : ""}
            </p>
          </div>
          <Suspense>
            <StatusFilter />
          </Suspense>
        </div>
      </FadeIn>
      <FadeIn delay={100}>
        <ClientsTable key={status ?? "all"} clients={clients} />
      </FadeIn>
    </div>
  );
}
