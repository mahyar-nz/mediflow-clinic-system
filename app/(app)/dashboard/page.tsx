import { Activity, CalendarDays, DollarSign, Stethoscope, UsersRound } from "lucide-react";
import { AppointmentsChart, RevenueChart } from "@/components/charts";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getSession } from "@/lib/auth";
import { appointments, notifications } from "@/lib/demo-data";
import { currency } from "@/lib/utils";
import { getDashboardData } from "@/services/clinic-service";

export default async function DashboardPage() {
  const session = await getSession();
  const data = getDashboardData();
  const roleWidgets =
    session?.role === "Doctor"
      ? ["Pending consults", "Lab reviews", "Critical patients"]
      : session?.role === "Receptionist"
        ? ["Check-ins", "Open calls", "Payment reminders"]
        : ["System health", "Revenue risk", "Staff utilization"];

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Appointments Today" value={String(data.stats.appointmentsToday)} change="+12% from yesterday" icon={CalendarDays} />
        <StatCard title="Revenue" value={currency(data.stats.revenue)} change="+18% this month" icon={DollarSign} />
        <StatCard title="Patients" value={String(data.stats.patients)} change="+24% growth" icon={UsersRound} />
        <StatCard title="Doctors" value={String(data.stats.doctors)} change="4 departments active" icon={Stethoscope} />
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Chart</CardTitle>
            <CardDescription>Monthly revenue performance across the clinic.</CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Role Dashboard</CardTitle>
            <CardDescription>{session?.role} workflow priorities.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {roleWidgets.map((item, index) => (
              <div key={item} className="flex items-center justify-between rounded-md border p-3">
                <div className="flex items-center gap-3">
                  <Activity className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
                <Badge>{[8, 5, 3][index]}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Appointments Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <AppointmentsChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((item) => (
              <div key={item} className="rounded-md border p-3 text-sm">{item}</div>
            ))}
          </CardContent>
        </Card>
      </section>
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Schedule</CardTitle>
          <CardDescription>Recent activity and appointments for the next clinic sessions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell className="font-medium">{appointment.patient}</TableCell>
                  <TableCell>{appointment.doctor}</TableCell>
                  <TableCell>{appointment.department}</TableCell>
                  <TableCell>{appointment.date} at {appointment.time}</TableCell>
                  <TableCell><StatusBadge status={appointment.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
