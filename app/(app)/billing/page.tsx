import { AlertCircle, CheckCircle2, Clock, DollarSign } from "lucide-react";
import { AppointmentsChart, RevenueChart } from "@/components/charts";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { invoices } from "@/lib/demo-data";
import { currency } from "@/lib/utils";

export default function BillingPage() {
  const paid = invoices.filter((invoice) => invoice.status === "Paid").reduce((sum, invoice) => sum + invoice.amount, 0);
  const outstanding = invoices.filter((invoice) => invoice.status !== "Paid").reduce((sum, invoice) => sum + invoice.amount, 0);
  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard title="Revenue Summary" value={currency(paid + outstanding)} change="All invoices" icon={DollarSign} />
        <StatCard title="Paid" value={currency(paid)} change="Settled payments" icon={CheckCircle2} />
        <StatCard title="Outstanding" value={currency(outstanding)} change="Needs follow-up" icon={AlertCircle} />
      </section>
      <section className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Revenue</CardTitle><CardDescription>Billing trend chart.</CardDescription></CardHeader>
          <CardContent><RevenueChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Payment Activity</CardTitle><CardDescription>Monthly appointment volume supporting revenue.</CardDescription></CardHeader>
          <CardContent><AppointmentsChart /></CardContent>
        </Card>
      </section>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" />Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Patient</TableHead><TableHead>Issued</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{invoice.patient}</TableCell>
                  <TableCell>{invoice.issuedAt}</TableCell>
                  <TableCell>{currency(invoice.amount)}</TableCell>
                  <TableCell><StatusBadge status={invoice.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
