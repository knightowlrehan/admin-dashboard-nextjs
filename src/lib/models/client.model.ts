import mongoose, { type Document, type Model, Schema } from "mongoose";
import type { ClientStatus } from "@/lib/data";

interface IClient extends Document {
  name: string;
  email: string;
  company: string;
  status: ClientStatus;
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<IClient>(
  {
    name:    { type: String, required: true },
    email:   { type: String, required: true, unique: true, lowercase: true },
    company: { type: String, required: true },
    status:  { type: String, enum: ["active", "inactive", "pending"], default: "pending" },
  },
  { timestamps: true }
);

const ClientModel: Model<IClient> =
  mongoose.models.Client ?? mongoose.model<IClient>("Client", schema);

export default ClientModel;
