
import { Eyebrow } from "@/components/eyebrow";

const booking = "https://marchbornstudios.as.me/";

export default function Contact() {
  return (
    <div className="inner-page">
      <section className="inner-hero contact-hero">
        <Eyebrow>GET IN TOUCH</Eyebrow>
        <h1>Let's make<br /><em>something happen.</em></h1>
        <p className="inner-lead">Have an audition coming up? Book a session and let's get to work.</p>
        <a className="button button-primary" href={booking} target="_blank" rel="noreferrer">Book a session <span>↗</span></a>
      </section>
      <section className="contact-details section-pad">
        <div><div className="section-kicker">VISITING THE STUDIO</div><h2>By appointment.<br /><em>Focused on you.</em></h2></div>
        <div><p>Studio location and arrival details are shared with confirmed bookings. This keeps the space appointment-only and gives each session the focus it deserves.</p><p>For booking questions, use the booking page to view available sessions and current appointment information.</p><a className="text-link" href={booking} target="_blank" rel="noreferrer">Open booking page <span>↗</span></a></div>
      </section>
    </div>
  );
}
