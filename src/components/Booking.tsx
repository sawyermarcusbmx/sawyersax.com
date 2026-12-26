import { smsLink } from "@/lib/booking";
import { BookingForm } from "./BookingForm";
import { Heading } from "./Section";

interface Props {
  name: string;
  emailText: string;
  email: string | null;
  phoneText: string;
  phone: string | null;
  eventTypes: string[];
}

export function Booking({ name, emailText, email, phoneText, phone, eventTypes }: Props) {
  return (
    <section aria-labelledby="book">
      <div className="wrap grid gap-12 py-14 sm:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="on-accent">
          <Heading id="book" title="Book a gig" note="D" />
          <div data-reveal>
            {phoneText && (
              <p className="font-display text-[clamp(1.7rem,3.6vw,2.9rem)] font-medium leading-tight wrap-anywhere">
                {phone ? <a href={`tel:${phone}`} className="text-accent">{phoneText}</a> : phoneText}
              </p>
            )}
            {phone && (
              <p className="mt-5 flex gap-3">
                <a className="btn-quiet" href={`tel:${phone}`}>Call</a>
                <a className="btn-quiet" href={smsLink(phone, name)}>Text</a>
              </p>
            )}
            {emailText && (
              <p className="mt-7 text-lg wrap-anywhere">
                {email ? <a href={`mailto:${email}`} className="text-accent underline underline-offset-4">{email}</a> : emailText}
              </p>
            )}
          </div>
        </div>
        <div data-reveal="right">
          <div className="rounded bg-page p-5 sm:p-9">
            <BookingForm email={email} eventTypes={eventTypes} />
          </div>
        </div>
      </div>
    </section>
  );
}
