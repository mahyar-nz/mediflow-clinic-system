import { FileText, FlaskConical, Paperclip, Pill } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const records = [
  { title: "Medical Notes", icon: FileText, items: ["Blood pressure stabilized after medication adjustment.", "Follow-up neurological exam recommended in two weeks."] },
  { title: "Diagnoses", icon: FlaskConical, items: ["Hypertension Stage I", "Type II Diabetes", "Seasonal asthma"] },
  { title: "Prescriptions", icon: Pill, items: ["Lisinopril 10mg", "Metformin 500mg", "Albuterol inhaler"] },
  { title: "Attachments", icon: Paperclip, items: ["cardiology-report.pdf", "blood-panel-june.csv", "xray-chest.png"] }
];

export default function RecordsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Medical Records</CardTitle>
          <CardDescription>Clinical notes, diagnoses, prescriptions, lab results, and attachments UI.</CardDescription>
        </CardHeader>
      </Card>
      <section className="grid gap-5 md:grid-cols-2">
        {records.map((record) => {
          const Icon = record.icon;
          return (
            <Card key={record.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Icon className="h-5 w-5 text-primary" />{record.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {record.items.map((item) => (
                  <div key={item} className="rounded-md border p-3 text-sm">{item}</div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
