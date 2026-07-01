import { Schema, models, model } from "mongoose";

const PatientSchema = new Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    condition: { type: String, required: true },
    status: { type: String, enum: ["Active", "Follow-up", "Critical", "Recovered"], default: "Active" },
    medicalHistory: [{ type: String }],
    allergies: [{ type: String }]
  },
  { timestamps: true }
);

export const Patient = models.Patient || model("Patient", PatientSchema);
