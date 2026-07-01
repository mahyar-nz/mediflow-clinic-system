import { Schema, models, model } from "mongoose";

const MedicalRecordSchema = new Schema(
  {
    patient: { type: String, required: true },
    doctor: { type: String, required: true },
    notes: { type: String, required: true },
    diagnoses: [{ type: String }],
    prescriptions: [{ type: String }],
    labResults: [{ name: String, status: String, date: String }],
    attachments: [{ name: String, url: String }]
  },
  { timestamps: true }
);

export const MedicalRecord = models.MedicalRecord || model("MedicalRecord", MedicalRecordSchema);
