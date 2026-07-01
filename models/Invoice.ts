import { Schema, models, model } from "mongoose";

const InvoiceSchema = new Schema(
  {
    patient: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["Paid", "Pending", "Overdue"], default: "Pending" },
    issuedAt: { type: String, required: true }
  },
  { timestamps: true }
);

export const Invoice = models.Invoice || model("Invoice", InvoiceSchema);
