"use client";

import { useActionState } from "react";
import { requestAppointment } from "@/app/services/[id]/book/actions";
import { AdminSubmit } from "@/components/admin/feedback";
import { FormError } from "./form-error";

export function BookingForm({
  serviceId,
  date,
  dateLabel,
  slots,
}: {
  serviceId: string;
  date: string;
  dateLabel: string;
  slots: string[];
}) {
  const [state, submit] = useActionState(requestAppointment, { error: "" });
  const field = "mt-1 block w-full rounded-xl border border-[#D9D2C2] bg-white p-3";

  if (!slots.length) {
    return <p className="empty-state">No times are available on {dateLabel}. Try another date.</p>;
  }

  return (
    <form action={submit} className="mt-5 grid gap-4 rounded-2xl border border-[#D9D2C2] bg-white p-5">
      <input name="serviceId" type="hidden" value={serviceId} />
      <input name="appointmentDate" type="hidden" value={date} />

      <label className="font-medium">
        Available time on {dateLabel} (Dhaka time)
        <select name="timeSlot" required className={field} defaultValue={state.timeSlot ?? ""}>
          <option value="" disabled>Select a time</option>
          {slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
        </select>
      </label>

      <label className="font-medium">
        Additional message (optional)
        <textarea
          name="message"
          rows={3}
          maxLength={500}
          className={field}
          defaultValue={state.message}
        />
      </label>

      <FormError message={state.error} />
      <AdminSubmit>Send appointment request</AdminSubmit>
    </form>
  );
}
