"use client";

import { useState } from "react";

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-2xl text-center">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Request received</h3>
        <p className="text-slate-600">
          Thanks for reaching out. We&apos;ll get back to you shortly at the
          email or phone number you provided.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
    >
      <h3 className="text-xl font-bold text-slate-900 mb-1">Get a Free Quote</h3>
      <p className="text-sm text-slate-500 mb-6">
        Tell us about your shipment and we&apos;ll get back to you fast.
      </p>

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="sr-only">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Full name"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
          <div>
            <label htmlFor="phone" className="sr-only">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Phone number"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pickup" className="sr-only">
              Pickup location
            </label>
            <input
              id="pickup"
              name="pickup"
              type="text"
              placeholder="Pickup location"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
          <div>
            <label htmlFor="dropoff" className="sr-only">
              Delivery location
            </label>
            <input
              id="dropoff"
              name="dropoff"
              type="text"
              placeholder="Delivery location"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="details" className="sr-only">
            Shipment details
          </label>
          <textarea
            id="details"
            name="details"
            rows={3}
            placeholder="What are you shipping? Weight, size, timing, anything we should know."
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-lg bg-sky-500 px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-sky-400 transition-colors disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Request My Quote"}
        </button>

        {status === "error" && (
          <p className="text-sm text-red-600 text-center">
            Something went wrong. Please email us directly at{" "}
            <a href="mailto:vmtpluswork@gmail.com" className="underline">
              vmtpluswork@gmail.com
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
