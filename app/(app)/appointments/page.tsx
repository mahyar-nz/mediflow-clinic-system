import { CalendarDays } from "lucide-react";
import { AppointmentForm } from "@/components/appointment-form";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appointments } from "@/lib/demo-data";

export default function AppointmentsPage() {
  return (
    <div className="grid gap-6">
      <AppointmentForm />
      <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-primary" />Appointment Calendar</CardTitle>
            <CardDescription>Compact schedule overview for the current week.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }).map((_, index) => (
              <div key={index} className="flex aspect-square items-center justify-center rounded-md border text-sm data-[active=true]:bg-primary data-[active=true]:text-primary-foreground" data-active={[2, 8, 15, 21].includes(index)}>
                {index + 1}
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Schedule Table</CardTitle>
            <CardDescription>Create, cancel, and monitor upcoming appointments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow><TableHead>Patient</TableHead><TableHead>Doctor</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead></TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell className="font-medium">{appointment.patient}</TableCell>
                    <TableCell>{appointment.doctor}</TableCell>
                    <TableCell>{appointment.date} {appointment.time}</TableCell>
                    <TableCell><StatusBadge status={appointment.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
