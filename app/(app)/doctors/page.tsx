import { Mail, Phone, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { doctors } from "@/lib/demo-data";

export default function DoctorsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Doctor Management</CardTitle>
          <CardDescription>Profiles, departments, availability, ratings, and contact information.</CardDescription>
        </CardHeader>
      </Card>
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {doctors.map((doctor) => (
          <Card key={doctor.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 font-semibold text-primary">
                  {doctor.name.split(" ").slice(-1)[0]?.[0]}
                </div>
                <Badge>{doctor.department}</Badge>
              </div>
              <h3 className="mt-5 font-semibold">{doctor.name}</h3>
              <p className="text-sm text-muted-foreground">{doctor.availability}</p>
              <div className="mt-4 flex items-center gap-1 text-amber-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-medium text-foreground">{doctor.rating}</span>
              </div>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><Mail className="h-4 w-4" />{doctor.email}</p>
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" />{doctor.phone}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
