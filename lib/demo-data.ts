import type { Appointment, Doctor, Invoice, Patient, Role } from "@/types";

export const demoUsers = [
  {
    id: "u_admin",
    name: "Dr. Sarah Morgan",
    email: "doctor@mediflow.com",
    password: "Demo1234",
    role: "Administrator" as Role
  },
  {
    id: "u_doctor",
    name: "Dr. Noah Patel",
    email: "noah@mediflow.com",
    password: "Demo1234",
    role: "Doctor" as Role
  },
  {
    id: "u_reception",
    name: "Ava Brooks",
    email: "reception@mediflow.com",
    password: "Demo1234",
    role: "Receptionist" as Role
  }
];

export const patients: Patient[] = [
  { id: "P-1001", name: "Olivia Bennett", age: 34, gender: "Female", phone: "+1 415 210 1180", email: "olivia@example.com", condition: "Hypertension", status: "Active", lastVisit: "2026-06-28" },
  { id: "P-1002", name: "Ethan Carter", age: 52, gender: "Male", phone: "+1 212 555 9021", email: "ethan@example.com", condition: "Diabetes Type II", status: "Follow-up", lastVisit: "2026-06-24" },
  { id: "P-1003", name: "Maya Rodriguez", age: 29, gender: "Female", phone: "+1 646 880 4432", email: "maya@example.com", condition: "Pregnancy Care", status: "Active", lastVisit: "2026-06-30" },
  { id: "P-1004", name: "Liam Wilson", age: 67, gender: "Male", phone: "+1 305 410 7734", email: "liam@example.com", condition: "Cardiac Rehab", status: "Critical", lastVisit: "2026-07-01" },
  { id: "P-1005", name: "Sophia Kim", age: 41, gender: "Female", phone: "+1 206 722 4411", email: "sophia@example.com", condition: "Asthma", status: "Recovered", lastVisit: "2026-06-20" },
  { id: "P-1006", name: "James Anderson", age: 45, gender: "Male", phone: "+1 718 332 1188", email: "james@example.com", condition: "Migraine", status: "Follow-up", lastVisit: "2026-06-26" }
];

export const doctors: Doctor[] = [
  { id: "D-301", name: "Dr. Noah Patel", department: "Cardiology", availability: "Mon, Wed, Fri", rating: 4.9, email: "noah@mediflow.com", phone: "+1 555 0101", patients: 148 },
  { id: "D-302", name: "Dr. Emma Chen", department: "Pediatrics", availability: "Tue, Thu, Sat", rating: 4.8, email: "emma@mediflow.com", phone: "+1 555 0102", patients: 190 },
  { id: "D-303", name: "Dr. Lucas Meyer", department: "Neurology", availability: "Mon-Fri", rating: 4.7, email: "lucas@mediflow.com", phone: "+1 555 0103", patients: 122 },
  { id: "D-304", name: "Dr. Amara Singh", department: "Dermatology", availability: "Wed-Sat", rating: 4.9, email: "amara@mediflow.com", phone: "+1 555 0104", patients: 164 }
];

export const appointments: Appointment[] = [
  { id: "A-9001", patient: "Olivia Bennett", doctor: "Dr. Noah Patel", department: "Cardiology", time: "09:00 AM", date: "2026-07-02", status: "Pending" },
  { id: "A-9002", patient: "Ethan Carter", doctor: "Dr. Emma Chen", department: "Internal Medicine", time: "10:30 AM", date: "2026-07-02", status: "Completed" },
  { id: "A-9003", patient: "Maya Rodriguez", doctor: "Dr. Amara Singh", department: "Dermatology", time: "12:15 PM", date: "2026-07-02", status: "Pending" },
  { id: "A-9004", patient: "Liam Wilson", doctor: "Dr. Lucas Meyer", department: "Neurology", time: "02:00 PM", date: "2026-07-03", status: "Cancelled" },
  { id: "A-9005", patient: "Sophia Kim", doctor: "Dr. Noah Patel", department: "Cardiology", time: "04:30 PM", date: "2026-07-03", status: "Completed" }
];

export const invoices: Invoice[] = [
  { id: "INV-2201", patient: "Olivia Bennett", amount: 420, status: "Paid", issuedAt: "2026-06-28" },
  { id: "INV-2202", patient: "Ethan Carter", amount: 780, status: "Pending", issuedAt: "2026-06-24" },
  { id: "INV-2203", patient: "Maya Rodriguez", amount: 310, status: "Paid", issuedAt: "2026-06-30" },
  { id: "INV-2204", patient: "Liam Wilson", amount: 1250, status: "Overdue", issuedAt: "2026-06-18" },
  { id: "INV-2205", patient: "Sophia Kim", amount: 260, status: "Paid", issuedAt: "2026-06-20" }
];

export const revenueSeries = [
  { month: "Jan", revenue: 28000, appointments: 190, patients: 75 },
  { month: "Feb", revenue: 34000, appointments: 228, patients: 92 },
  { month: "Mar", revenue: 31200, appointments: 214, patients: 88 },
  { month: "Apr", revenue: 42100, appointments: 270, patients: 114 },
  { month: "May", revenue: 45800, appointments: 305, patients: 132 },
  { month: "Jun", revenue: 51200, appointments: 338, patients: 151 }
];

export const departmentStats = [
  { name: "Cardiology", value: 32 },
  { name: "Pediatrics", value: 24 },
  { name: "Neurology", value: 18 },
  { name: "Dermatology", value: 16 },
  { name: "Radiology", value: 10 }
];

export const notifications = [
  "Lab results uploaded for Liam Wilson",
  "Three invoices are awaiting payment",
  "Dr. Chen updated Saturday availability",
  "Critical follow-up scheduled for Cardiology"
];
