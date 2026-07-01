import { Schema, models, model } from "mongoose";

const NotificationSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    read: { type: Boolean, default: false },
    role: { type: String, enum: ["Administrator", "Doctor", "Receptionist"], default: "Administrator" }
  },
  { timestamps: true }
);

export const Notification = models.Notification || model("Notification", NotificationSchema);
