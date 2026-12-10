"use client";

import { useState, type FormEvent } from "react";
import { TriangleAlert } from "lucide-react";
import { services, site } from "@/lib/site";

const field =
  "mt-2 block w-full rounded-[4px] border-2 border-iron/25 bg-white px-4 text-base text-iron placeholder:text-steel-dark/70 focus-visible:border-iron focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-iron";

// No backend is connected yet, so submitting never reports success: it says
// plainly that online requests aren't available and points to the phone number.
export function EstimateForm() {
  const [attempted, setAttempted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttempted(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[4px] border-2 border-iron bg-white p-6 sm:p-8"
    >
      <h3 className="heading-sub mb-6 text-[1.5rem]">Request an estimate</h3>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-bold">
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            className={`${field} h-12`}
          />
        </label>
        <label className="block text-sm font-bold">
          Phone
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            required
            className={`${field} h-12`}
          />
        </label>
      </div>

      <label className="mt-5 block text-sm font-bold">
        Service needed
        <select
          name="service"
          defaultValue=""
          required
          className={`${field} h-12`}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Not sure">Not sure</option>
        </select>
      </label>

      <label className="mt-5 block text-sm font-bold">
        What&rsquo;s going on? <span className="font-normal">(optional)</span>
        <textarea
          name="details"
          rows={4}
          className={`${field} resize-y py-3`}
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-[4px] bg-amber text-base font-bold tracking-[0.06em] text-iron uppercase transition-colors hover:bg-amber-bright sm:w-auto sm:px-10"
      >
        Send request
      </button>

      {attempted && (
        <div
          role="status"
          className="mt-4 flex gap-3 rounded-[4px] border-2 border-iron bg-white p-4 text-sm"
        >
          <TriangleAlert
            size={20}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>
            <strong>Online requests aren&rsquo;t available yet.</strong> Please
            call{" "}
            <a
              href={site.phoneHref}
              className="font-bold underline underline-offset-2"
            >
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
