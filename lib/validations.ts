import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters")
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Name is required"),
  role: z.enum(["Administrator", "Doctor", "Receptionist"])
});

export const appointmentSchema = z.object({
  patient: z.string().min(2),
  doctor: z.string().min(2),
  department: z.string().min(2),
  date: z.string().min(8),
  time: z.string().min(3),
  status: z.enum(["Completed", "Pending", "Cancelled"]).default("Pending")
});

export const patientSchema = z.object({
  name: z.string().min(2),
  age: z.coerce.number().min(0).max(130),
  gender: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email(),
  condition: z.string().min(2),
  status: z.enum(["Active", "Follow-up", "Critical", "Recovered"])
});
