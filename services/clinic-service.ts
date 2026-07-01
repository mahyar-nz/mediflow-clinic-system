import { appointments, departmentStats, doctors, invoices, notifications, patients, revenueSeries } from "@/lib/demo-data";

export function getDashboardData() {
  const revenue = invoices.reduce((total, invoice) => total + invoice.amount, 0);
  const outstanding = invoices.filter((invoice) => invoice.status !== "Paid").reduce((total, invoice) => total + invoice.amount, 0);

  return {
    stats: {
      patients: patients.length,
      doctors: doctors.length,
      appointmentsToday: appointments.filter((appointment) => appointment.date === "2026-07-02").length,
      revenue,
      outstanding
    },
    appointments,
    patients,
    doctors,
    invoices,
    revenueSeries,
    departmentStats,
    notifications
  };
}
