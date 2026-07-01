import { Schema, models, model } from "mongoose";

const AppointmentSchema = new Schema(
  {
    patient: { type: String, required: true },
    doctor: { type: String, required: true },
    department: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ["Completed", "Pending", "Cancelled"], default: "Pending" }
  },
  { timestamps: true }
);

export const Appointment = models.Appointment || model("Appointment", AppointmentSchema);
