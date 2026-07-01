import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoginPage() {
  return (
    <Suspense fallback={<Skeleton className="h-[520px] w-full max-w-md" />}>
      <AuthForm mode="login" />
    </Suspense>
  );
}
