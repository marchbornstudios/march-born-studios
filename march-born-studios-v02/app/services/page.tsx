
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";

export default function Services() {
  return (
    <div className="inner-page">
      <section className="inner-hero">
        <Eyebrow>SESSIONS & PRICING</Eyebrow>
        <h1>
          Focused time.<br />
          <em>Better together.</em>
        </h1>
        <p className="inner-lead">
          A dedicated space and a committed reader, so you can put your
          attention where it belongs: on the audition.
        </p>
      </section>

      <section className="services-list section-pad">
        <article
          className="service-card"
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div className="service-card-top">
            <span>01 / STANDARD</span>
            <span>60 MINUTES</span>
          </div>

          <div className="service-main">
            <div>
              <h2>Standard Self-Tape Session</h2>
              <p>
                One focused hour to get set, work through your scene,
                and capture your audition.
              </p>
            </div>
            <div className="service-price">
              $35 <small>CAD</small>
            </div>
          </div>

          <p>
            <strong>Best suited for:</strong> Commercial auditions,
            single-scene auditions, and shorter audition requirements.
          </p>

          <ul>
            <li>Dedicated recording space</li>
            <li>Ready reader</li>
            <li>Another set of eyes on your work</li>
            <li>Audition footage package</li>
          </ul>

          <Link
            className="button button-primary"
            href="/book"
            style={{ marginTop: "auto", alignSelf: "flex-start" }}
          >
            Book Standard Session <span>↗</span>
          </Link>
        </article>

        <article
          className="service-card service-card-featured"
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div className="service-card-top">
            <span>02 / EXTENDED</span>
            <span>2 HOURS</span>
          </div>

          <div className="service-main">
            <div>
              <h2>Extended Self-Tape Session</h2>
              <p>
                More room to explore different interpretations,
                experiment, and refine your work without rushing.
              </p>
            </div>
            <div className="service-price">
              $50 <small>CAD</small>
            </div>
          </div>

          <p>
            <strong>Best suited for:</strong> Multi-scene auditions,
            longer scripts, and auditions requiring additional
            preparation and review time.
          </p>

          <ul>
            <li>Two hours of studio time</li>
            <li>Reader support and collaboration</li>
            <li>Space to explore more choices</li>
            <li>Additional playback and footage review</li>
            <li>Audition footage package</li>
          </ul>

          <Link
            className="button button-primary"
            href="/book"
            style={{ marginTop: "auto", alignSelf: "flex-start" }}
          >
            Book Extended Session <span>↗</span>
          </Link>
        </article>
      </section>

      <section className="service-note section-pad">
        <div className="section-kicker">A NOTE ON THE EXPERIENCE</div>
        <h2>
          It's your audition.<br />
          <em>We'll work as a team.</em>
        </h2>
        <p>
          Every actor arrives with a different process. We start by seeing
          what you need, then adjust. Sometimes that's a light suggestion;
          sometimes it's trying a completely different way in. The aim is
          always to help you leave with work you're proud to submit.
        </p>
      </section>
    </div>
  );
}
