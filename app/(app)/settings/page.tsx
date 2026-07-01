import { Bell, Building2, Clock, UserCog } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Clinic information, working hours, notifications, account settings, and dark mode.</CardDescription>
        </CardHeader>
      </Card>
      <section className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5 text-primary" />Clinic Information</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="space-y-2"><Label>Clinic name</Label><Input defaultValue="MediFlow Health Center" /></div>
            <div className="space-y-2"><Label>Address</Label><Input defaultValue="1200 Care Avenue, San Francisco, CA" /></div>
            <Button>Save clinic info</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" />Working Hours</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="space-y-2"><Label>Weekdays</Label><Input defaultValue="08:00 - 18:00" /></div>
            <div className="space-y-2"><Label>Saturday</Label><Input defaultValue="09:00 - 14:00" /></div>
            <Button>Update hours</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary" />Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            {["Appointment reminders", "Billing alerts", "Lab result updates"].map((item) => (
              <label key={item} className="flex items-center justify-between rounded-md border p-3">
                <span>{item}</span><input type="checkbox" defaultChecked className="h-4 w-4" />
              </label>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><UserCog className="h-5 w-5 text-primary" />Account Settings</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between rounded-md border p-3"><span className="text-sm font-medium">Dark Mode</span><ThemeToggle /></div>
            <Button variant="outline">Manage account security</Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
