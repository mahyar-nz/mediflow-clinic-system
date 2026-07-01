"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarPlus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { appointmentSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FormValues = z.infer<typeof appointmentSchema>;

export function AppointmentForm() {
  const [loading, setLoading] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { patient: "", doctor: "", department: "", date: "2026-07-04", time: "09:00", status: "Pending" }
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    const response = await fetch("/api/appointments", { method: "POST", body: JSON.stringify(values) });
    setLoading(false);
    if (!response.ok) {
      toast.error("Appointment could not be created");
      return;
    }
    toast.success("Appointment scheduled");
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarPlus className="h-5 w-5 text-primary" />
          Create Appointment
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2">
          {(["patient", "doctor", "department", "date", "time"] as const).map((field) => (
            <div key={field} className="space-y-2">
              <Label htmlFor={field}>{field.replace(/^\w/, (letter) => letter.toUpperCase())}</Label>
              <Input id={field} type={field === "date" ? "date" : field === "time" ? "time" : "text"} {...form.register(field)} />
            </div>
          ))}
          <div className="md:col-span-2">
            <Button disabled={loading} className="w-full md:w-auto">
              {loading ? "Scheduling..." : "Schedule Appointment"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
