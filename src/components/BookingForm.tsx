"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { type Booking, bookingBody, bookingSubject, mailtoLink } from "@/lib/booking";

function read(form: HTMLFormElement): Booking {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) ?? "");
  return { name: get("name"), date: get("date"), location: get("location"), eventType: get("eventType"), message: get("message") };
}

/** `required` accepts a lone space; this does not. */
function rejectBlank(event: FormEvent<HTMLInputElement>) {
  const { value } = event.currentTarget;
  event.currentTarget.setCustomValidity(value && !value.trim() ? "Please fill this in." : "");
}

export function BookingForm({ email, eventTypes }: { email: string | null; eventTypes: string[] }) {
  const form = useRef<HTMLFormElement>(null);
  const date = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [hasDate, setHasDate] = useState(false);

  // Set in the browser: the page is built once, so "today" is only known here.
  useEffect(() => {
    const now = new Date();
    date.current!.min = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return setStatus("The booking email has not been added to this site yet.");
    window.location.assign(mailtoLink(email, read(event.currentTarget)));
    setStatus(`Your email app should be opening. If nothing happens, copy the message and send it to ${email}.`);
  }

  async function copy() {
    if (!form.current!.reportValidity()) return;
    const booking = read(form.current!);
    try {
      await navigator.clipboard.writeText(`${bookingSubject(booking)}\n\n${bookingBody(booking)}`);
      setStatus(email ? `Copied. Paste it into an email to ${email}.` : "Copied.");
    } catch {
      setStatus("Your browser blocked copying. Please call, text or email using the details on this page.");
    }
  }

  return (
    <form ref={form} onSubmit={submit} className="grid content-start gap-5 font-semibold sm:grid-cols-2">
      <label className="sm:col-span-2">Your name<input className="field" name="name" autoComplete="name" required maxLength={100} placeholder="First and last name" onInput={rejectBlank} /></label>
      <label>Event date<input ref={date} className="field" name="date" type="date" required data-empty={hasDate ? undefined : ""} onChange={(event) => setHasDate(!!event.target.value)} /></label>
      <label>Event type
        <select className="field" name="eventType" required defaultValue="">
          <option value="">Choose one</option>
          {eventTypes.map((type, i) => <option key={i}>{type}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label className="sm:col-span-2">Location<input className="field" name="location" required maxLength={150} placeholder="Venue or city" onInput={rejectBlank} /></label>
      <label className="sm:col-span-2">Message (optional)<textarea className="field resize-y" name="message" rows={5} maxLength={1200} placeholder="Gig type, style, requests, etc." /></label>
      <p id="help" className="font-normal text-body sm:col-span-2">This opens a ready-written email in your email app. Press send there to finish.</p>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button className="btn" type="submit" aria-describedby="help">Open email draft</button>
        <button className="btn-quiet" type="button" onClick={copy}>Copy message</button>
      </div>
      <p role="status" className="min-h-7 font-normal sm:col-span-2">{status}</p>
    </form>
  );
}
