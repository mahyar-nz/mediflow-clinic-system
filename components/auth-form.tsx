"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { loginSchema, registerSchema } from "@/lib/validations";
import { AppLogo } from "@/components/app-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const schema = mode === "login" ? loginSchema : registerSchema;
  type Values = z.infer<typeof schema>;
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues:
      mode === "login"
        ? ({ email: "doctor@mediflow.com", password: "Demo1234" } as Values)
        : ({ name: "", email: "", password: "", role: "Receptionist" } as Values)
  });

  async function onSubmit(values: Values) {
    setLoading(true);
    const response = await fetch(`/api/auth/${mode}`, { method: "POST", body: JSON.stringify(values) });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      toast.error(data.message ?? "Authentication failed");
      return;
    }
    router.push(searchParams.get("next") ?? "/dashboard");
    router.refresh();
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <AppLogo />
        <CardTitle className="pt-4 text-2xl">{mode === "login" ? "Welcome back" : "Create your clinic account"}</CardTitle>
        <CardDescription>
          {mode === "login" ? "Use the demo account or your clinic credentials." : "MongoDB persistence is used for new accounts."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {mode === "register" ? (
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" {...form.register("name" as never)} />
            </div>
          ) : null}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...form.register("email" as never)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...form.register("password" as never)} />
          </div>
          {mode === "register" ? (
            <div className="space-y-2">
              <Label>Role</Label>
              <Select defaultValue="Receptionist" onValueChange={(value) => form.setValue("role" as never, value as never)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Administrator">Administrator</SelectItem>
                  <SelectItem value="Doctor">Doctor</SelectItem>
                  <SelectItem value="Receptionist">Receptionist</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ) : null}
          <Button disabled={loading} className="w-full">
            {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
          </Button>
        </form>
        <div className="mt-5 flex items-center justify-between text-sm">
          <Link className="text-primary hover:underline" href="/forgot-password">
            Forgot password?
          </Link>
          <Link className="text-primary hover:underline" href={mode === "login" ? "/register" : "/login"}>
            {mode === "login" ? "Register" : "Sign in"}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
