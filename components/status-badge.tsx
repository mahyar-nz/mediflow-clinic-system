import { Badge } from "@/components/ui/badge";
import type { AppointmentStatus, PatientStatus, PaymentStatus } from "@/types";

export function StatusBadge({ status }: { status: AppointmentStatus | PatientStatus | PaymentStatus }) {
  const variant =
    status === "Completed" || status === "Paid" || status === "Recovered" || status === "Active"
      ? "success"
      : status === "Pending" || status === "Follow-up"
        ? "warning"
        : "danger";
  return <Badge variant={variant}>{status}</Badge>;
}
