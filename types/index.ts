export type Role = "Administrator" | "Doctor" | "Receptionist";
export type AppointmentStatus = "Completed" | "Pending" | "Cancelled";
export type PatientStatus = "Active" | "Follow-up" | "Critical" | "Recovered";
export type PaymentStatus = "Paid" | "Pending" | "Overdue";

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  condition: string;
  status: PatientStatus;
  lastVisit: string;
}

export interface Doctor {
  id: string;
  name: string;
  department: string;
  availability: string;
  rating: number;
  email: string;
  phone: string;
  patients: number;
}

export interface Appointment {
  id: string;
  patient: string;
  doctor: string;
  department: string;
  time: string;
  date: string;
  status: AppointmentStatus;
}

export interface Invoice {
  id: string;
  patient: string;
  amount: number;
  status: PaymentStatus;
  issuedAt: string;
}
