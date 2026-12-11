"use client";

import { useEffect, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";

const notices: Record<string, string> = {
  saved: "Service saved.",
  activated: "Service activated.",
  deactivated: "Service deactivated.",
  deleted: "Service deleted from the catalog.",
  blocked: "Customer blocked.",
  unblocked: "Customer unblocked.",
};

export function AdminFeedback({ result }: { result?: string }) {
  useEffect(() => {
    if (result === "failed") {
      toast.error("The change could not be saved. Please try again.", { id: result });
    } else if (result && Object.hasOwn(notices, result)) {
      toast.success(notices[result], { id: result });
    }
  }, [result]);

  return null;
}

export function AdminSubmit({
  children,
  className = "button button-primary",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? "Saving…" : children}
    </button>
  );
}
