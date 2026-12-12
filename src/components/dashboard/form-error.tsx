"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export function FormError({ message }: { message: string }) {
  useEffect(() => {
    if (message) toast.error(message);
  }, [message]);

  return message ? <p role="alert" className="text-sm text-red-800">{message}</p> : null;
}
