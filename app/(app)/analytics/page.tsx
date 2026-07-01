import { DepartmentChart, RevenueChart } from "@/components/charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { departmentStats, revenueSeries } from "@/lib/demo-data";

export default function AnalyticsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Analytics Dashboard</CardTitle>
          <CardDescription>Revenue, appointments, patient growth, department statistics, and monthly reporting.</CardDescription>
        </CardHeader>
      </Card>
      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <CardHeader><CardTitle>Monthly Reports</CardTitle><CardDescription>Revenue and growth insights.</CardDescription></CardHeader>
          <CardContent><RevenueChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Department Statistics</CardTitle></CardHeader>
          <CardContent>
            <DepartmentChart />
            <div className="mt-4 grid gap-2">
              {departmentStats.map((department) => (
                <div key={department.name} className="flex items-center justify-between rounded-md border p-2 text-sm">
                  <span>{department.name}</span><span className="font-semibold">{department.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {revenueSeries.slice(-3).map((item) => (
          <Card key={item.month}>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{item.month} patient growth</p>
              <p className="mt-2 text-2xl font-semibold">{item.patients}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
