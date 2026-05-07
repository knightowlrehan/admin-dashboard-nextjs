import type { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import ClientModel from "@/lib/models/client.model";
import type { ClientStatus } from "@/lib/data";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const status = request.nextUrl.searchParams.get("status") as ClientStatus | null;
    const filter = status ? { status } : {};

    const docs = await ClientModel.find(filter).select("-__v").lean();

    const clients = docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      email: d.email,
      company: d.company,
      status: d.status,
    }));

    return Response.json({ data: clients });
  } catch (error) {
    console.error("[GET /api/clients]", error);
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, company, status } = await request.json();

    if (!name || !email || !company) {
      return Response.json({ message: "name, email, and company are required" }, { status: 400 });
    }

    await connectDB();
    const client = await ClientModel.create({ name, email, company, status });

    return Response.json(
      { message: "Client created", data: { id: String(client._id), name: client.name, email: client.email, company: client.company, status: client.status } },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (typeof error === "object" && error !== null && "code" in error && (error as { code: number }).code === 11000) {
      return Response.json({ message: "A client with that email already exists" }, { status: 409 });
    }
    console.error("[POST /api/clients]", error);
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
