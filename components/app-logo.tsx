import { Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-semibold", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-glow">
        <Activity className="h-5 w-5" />
      </span>
      <span className="text-xl">MediFlow</span>
    </div>
  );
}
