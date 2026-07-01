import { FileHeart, Filter } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { PatientTable } from "@/components/patient-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { patients } from "@/lib/demo-data";

export default function PatientsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Patient Management</CardTitle>
          <CardDescription>Search, filter, paginate, and review complete patient profiles.</CardDescription>
        </CardHeader>
        <CardContent>
          <PatientTable />
        </CardContent>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Patient Details</CardTitle>
            <CardDescription>Profile snapshot for {patients[0].name}.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm">
            {Object.entries({ Age: patients[0].age, Gender: patients[0].gender, Email: patients[0].email, Phone: patients[0].phone, Condition: patients[0].condition }).map(([label, value]) => (
              <div key={label} className="flex justify-between rounded-md border p-3"><span className="text-muted-foreground">{label}</span><span className="font-medium">{value}</span></div>
            ))}
          </CardContent>
        </Card>
        <EmptyState icon={FileHeart} title="Medical history ready" description="Structured timelines can hold diagnoses, prescriptions, lab results, and document attachments." action="Add medical note" />
      </div>
      <EmptyState icon={Filter} title="Advanced filters" description="Status, department, risk level, last visit date, and assigned doctor filters are ready for backend expansion." />
    </div>
  );
}
