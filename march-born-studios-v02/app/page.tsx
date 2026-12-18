
import Link from "next/link";
import Image from "next/image";
import { Eyebrow } from "@/components/eyebrow";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <Eyebrow>SELF-TAPE STUDIO · MISSISSAUGA</Eyebrow>

          <h1>
            You're not in this audition
            <br />
            <em>alone.</em>
          </h1>

          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "23px",
              fontStyle: "italic",
              color: "#bfc3c4",
              marginTop: "-8px",
              marginBottom: "22px",
              letterSpacing: "-.025em",
            }}
          >
            In Your Corner.
          </div>

          <p className="hero-copy">
            You bring the performance. We bring the space, the perspective,
            and the support to help you do your best work.
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" href="/book">
              Book a Session <span>↗</span>
            </Link>
            <Link className="button button-quiet" href="/about">
              Get to know us <span>→</span>
            </Link>
          </div>

          <div className="hero-footnote">
            <span className="status-dot" /> Thoughtful reads. A second pair
            of eyes. A team in your corner.
          </div>
        </div>

        <div className="hero-visual" aria-label="March Born Studios">
          <div className="visual-frame">
            <Image
              src="/March%20Born%20Filler.jpg"
              alt="March Born Studios"
              fill
              priority
              sizes="(max-width: 650px) 94vw, 45vw"
              className="hero-photo"
            />

            <div className="hero-photo-shade" />

            <div className="visual-caption">
              <span>01 / THE SPACE</span>
              <span>Made for the work.</span>
            </div>
          </div>

          <div className="visual-index">MBS — 001</div>
        </div>

        <div className="hero-scroll">
          SCROLL TO EXPLORE <span>↓</span>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="section-kicker">
          A DIFFERENT KIND OF SELF-TAPE EXPERIENCE
        </div>

        <div className="intro-grid">
          <h2>
            More than a place
            <br />
            to record. <em>A place</em>
            <br />
            <em>to perform.</em>
          </h2>

          <div className="intro-copy">
            <p className="lead">
              An audition can ask a lot of you. Getting it on camera shouldn't
              mean doing everything alone.
            </p>

            <p>
              At March Born Studios, you get a focused space, a committed
              reader, and another set of eyes on the work. We take the time
              to understand what you need, then work together to help you put
              your best foot forward.
            </p>

            <Link className="text-link" href="/about">
              The thinking behind the studio <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-band">
        <div className="feature-image">
          <div className="feature-image-overlay" />
          <div className="feature-image-label">THE WORK IS PERSONAL.</div>
        </div>

        <div className="feature-copy">
          <Eyebrow>IN YOUR CORNER</Eyebrow>

          <h2>
            You're not
            <br />
            going in alone.
          </h2>

          <p>
            First, we see where you're at. Then we find the right level of
            support — whether that's a quiet, focused read or trying
            something completely different.
          </p>

          <p>
            Sometimes the smallest adjustment opens up a whole new
            possibility. Sometimes the best thing we can do is give you
            the room to do your thing.
          </p>

          <Link className="text-link" href="/services">
            Explore the sessions <span>→</span>
          </Link>
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="section-kicker">THE MARCH BORN APPROACH</div>

        <div className="principles-heading">
          <h2>
            Professional,
            <br />
            <em>but personal.</em>
          </h2>

          <p>
            Good work comes from trust. We take the audition seriously
            without making the room feel serious.
          </p>
        </div>

        <div className="principle-grid">
          <article className="principle-card">
            <span>01</span>
            <h3>A second pair of eyes</h3>
            <p>
              Step out of the loop of directing, reading, recording, and
              reviewing everything yourself.
            </p>
          </article>

          <article className="principle-card">
            <span>02</span>
            <h3>A reader who is present</h3>
            <p>
              Your scene deserves more than someone simply saying the
              lines. We engage with the material and support the moment.
            </p>
          </article>

          <article className="principle-card">
            <span>03</span>
            <h3>Room to experiment</h3>
            <p>
              Explore choices, shift your approach, and take creative
              risks. The process should work for you.
            </p>
          </article>
        </div>
      </section>

      <section className="quote-section">
        <blockquote>We've got your back.</blockquote>
        <p>You're the one auditioning. But you're not doing it alone.</p>

        <Link className="button button-glass" href="/book">
          Let's get to work <span>↗</span>
        </Link>
      </section>

      <section className="pricing-preview section-pad">
        <div>
          <div className="section-kicker">
            SIMPLE, STRAIGHTFORWARD SESSIONS
          </div>

          <h2>
            Make room
            <br />
            <em>for your best work.</em>
          </h2>
        </div>

        <div className="pricing-preview-right">
          <div className="price-row">
            <div>
              <span>01 / STANDARD</span>
              <h3>Standard Self-Tape Session</h3>
              <p>One focused hour for your audition.</p>
            </div>
            <strong>$35 <small>CAD</small></strong>
          </div>

          <div className="price-row">
            <div>
              <span>02 / EXTENDED</span>
              <h3>Extended Self-Tape Session</h3>
              <p>More time to explore, review, and refine.</p>
            </div>
            <strong>$50 <small>CAD</small></strong>
          </div>

          <Link className="text-link" href="/services">
            Session details and booking <span>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
