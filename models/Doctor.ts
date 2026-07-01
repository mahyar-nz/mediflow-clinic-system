import { Schema, models, model } from "mongoose";

const DoctorSchema = new Schema(
  {
    name: { type: String, required: true },
    department: { type: String, required: true },
    availability: { type: String, required: true },
    rating: { type: Number, default: 5 },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    patients: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Doctor = models.Doctor || model("Doctor", DoctorSchema);
