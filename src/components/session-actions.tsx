"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const buttonClass =
  "rounded-xl bg-[#092C21] px-4 py-2.5 font-semibold text-white hover:bg-[#164739] disabled:opacity-60";

export function SignOutButton() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function signOut() {
    setError("");
    setPending(true);

    try {
      const result = await authClient.signOut();

      if (result.error) {
        setError("Could not sign out. Please try again.");
        return;
      }

      window.location.replace("/sign-in");
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={signOut} disabled={pending} className={buttonClass}>
        {pending ? "Signing out…" : "Sign out"}
      </button>

      {error && <p role="alert" className="mt-2 text-sm text-red-800">{error}</p>}
    </div>
  );
}