
import { Eyebrow } from "@/components/eyebrow";

export default function About() {
  return (
    <div className="inner-page">
      <section className="about-body section-pad">
        <div className="about-portrait">
          <div className="portrait-placeholder">
            <span>MICHAEL S. TAYLOR</span>
            <small>FOUNDER & ACTOR · MAIN PORTRAIT</small>
          </div>
        </div>

        <div className="about-copy">
          <Eyebrow>THE FOUNDER</Eyebrow>
          <h1>Michael S. Taylor</h1>
          <div className="section-kicker">FOUNDER & ACTOR</div>

          <p>
            Michael S. Taylor is a Canadian actor and founder of
            March Born Studios. A graduate of Toronto Film School
            with distinction, his on-camera work includes
            appearances on TLC and Sportsnet.
          </p>

          <p>
            Having experienced the audition process firsthand,
            Michael created March Born Studios to give actors a
            professional, thoughtfully equipped environment
            where they can focus on their performance and do
            their best work.
          </p>

          <a
            className="about-instagram-link"
            href="https://www.instagram.com/YOUR_USERNAME/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get to know Michael <span>↗</span>
          </a>
        </div>
      </section>

      <section className="about-background section-pad">
        <div className="section-kicker">THE EXPERIENCE BEHIND THE STUDIO</div>
        <h2>Built from an actor's perspective.</h2>

        <div className="about-photo-grid">
          <div className="about-photo-item">
            <div className="portrait-placeholder">
              <span>TORONTO FILM SCHOOL</span>
              <small>GRADUATION PHOTOGRAPH</small>
            </div>
            <div className="section-kicker">EDUCATION</div>
            <h3>Toronto Film School</h3>
            <p>Acting for Film, TV & Theatre · Graduate with Distinction</p>
          </div>

          <div className="about-photo-item">
            <div className="portrait-placeholder">
              <span>ON SET</span>
              <small>PRODUCTION PHOTOGRAPH</small>
            </div>
            <div className="section-kicker">ON-CAMERA EXPERIENCE</div>
            <h3>Work in front of the camera</h3>
            <p>Appearances on TLC and Sportsnet.</p>
          </div>
        </div>
      </section>

      <section className="about-philosophy section-pad">
        <div className="section-kicker">A PERSONAL APPROACH</div>
        <h2>I'm here to be part of your team.</h2>

        <p>
          Every actor works differently. Sometimes a fresh
          perspective makes all the difference. Sometimes the
          best thing a reader can do is step back and let the
          work happen.
        </p>

        <p>
          My role is to support your process, not take it over.
        </p>

        <div className="signature">Michael S. Taylor</div>
        <div className="signature-caption">
          FOUNDER & ACTOR, MARCH BORN STUDIOS
        </div>
      </section>

      <section className="about-manifesto">
        <div className="section-kicker">A GUIDING THOUGHT</div>
        <blockquote>
          We learn the rules<br />
          so we can eventually<br />
          <em>break them.</em>
        </blockquote>
        <p>
          Creative work needs craft. It also needs curiosity,
          trust, and the freedom to try something new.
        </p>
      </section>
    </div>
  );
}
