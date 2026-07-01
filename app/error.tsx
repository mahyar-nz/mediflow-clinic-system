"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="glass-panel max-w-md rounded-lg p-8 text-center">
        <AlertTriangle className="mx-auto mb-4 h-10 w-10 text-destructive" />
        <h1 className="text-2xl font-semibold">Something needs attention</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          MediFlow could not load this view. Please try again.
        </p>
        <Button className="mt-6" onClick={reset}>
          Reload
        </Button>
      </div>
    </main>
  );
}
