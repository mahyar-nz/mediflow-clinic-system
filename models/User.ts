import mongoose, { Schema, models, model } from "mongoose";
import type { Role } from "@/types";

export interface IUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: Role;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["Administrator", "Doctor", "Receptionist"], default: "Receptionist" }
  },
  { timestamps: true }
);

export const User = models.User || model<IUser>("User", UserSchema);
