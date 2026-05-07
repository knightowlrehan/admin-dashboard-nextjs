export type ClientStatus = "active" | "inactive" | "pending";

export type Client = {
  id: string;
  name: string;
  email: string;
  company: string;
  status: ClientStatus;
};
