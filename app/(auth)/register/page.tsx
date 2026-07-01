import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { Skeleton } from "@/components/ui/skeleton";

export default function RegisterPage() {
  return (
    <Suspense fallback={<Skeleton className="h-[560px] w-full max-w-md" />}>
      <AuthForm mode="register" />
    </Suspense>
  );
}
