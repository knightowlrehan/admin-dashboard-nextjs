import type { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import ClientModel from "@/lib/models/client.model";
import type { ClientStatus } from "@/lib/data";

function err(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function GET(request: NextRequest) {
  await connectDB();
  const status = request.nextUrl.searchParams.get(
    "status",
  ) as ClientStatus | null;
  const docs = await ClientModel.find(status ? { status } : {})
    .select("-__v")
    .lean();
  const clients = docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    email: d.email,
    company: d.company,
    status: d.status,
  }));

  return Response.json({ data: clients });
}

export async function POST(request: NextRequest) {
  const { name, email, company, status } = await request.json();

  if (!name || !email || !company)
    return err("name, email, and company are required", 400);

  await connectDB();

  try {
    const client = await ClientModel.create({ name, email, company, status });
    return Response.json(
      {
        message: "Client created",
        data: {
          id: String(client._id),
          name: client.name,
          email: client.email,
          company: client.company,
          status: client.status,
        },
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    if (error instanceof Error && (error as { code?: number }).code === 11000)
      return err("A client with that email already exists", 409);
    throw error;
  }
}
