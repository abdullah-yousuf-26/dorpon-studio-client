"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";

export function RefreshPaymentStatus() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    let checks = 0;
    const interval = window.setInterval(() => {
      router.refresh();
      checks += 1;

      if (checks === 6) window.clearInterval(interval);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [router]);

  return (
    <button
      type="button"
      className="button button-outline"
      disabled={pending}
      onClick={() => startTransition(() => router.refresh())}
    >
      {pending ? "Checking…" : "Check payment status"}
    </button>
  );
}
