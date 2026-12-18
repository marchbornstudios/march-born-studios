
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";

export default function Contact() {
  return (
    <div className="inner-page">
      <section className="inner-hero contact-hero">
        <Eyebrow>GET IN TOUCH</Eyebrow>
        <h1>
          Let's make
          <br />
          <em>something happen.</em>
        </h1>

        <p className="inner-lead">
          Have an audition coming up? Book a session and let's get to work.
        </p>

        <Link className="button button-primary" href="/book">
          Book a session <span>↗</span>
        </Link>
      </section>

      <section className="contact-details section-pad">
        <div>
          <div className="section-kicker">VISITING THE STUDIO</div>
          <h2>
            By appointment.
            <br />
            <em>Focused on you.</em>
          </h2>
        </div>

        <div>
          <p>
            Studio location and arrival details are shared with confirmed
            bookings. This keeps the space appointment-only and gives each
            session the focus it deserves.
          </p>

          <p>
            For booking questions, use the booking page to view available
            sessions and current appointment information.
          </p>

          <Link className="text-link" href="/book">
            Open booking page <span>↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
