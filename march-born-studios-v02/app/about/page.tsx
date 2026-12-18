
import Image from "next/image";
import { Eyebrow } from "@/components/eyebrow";

export default function About() {
  return (
    <div className="inner-page">

      {/* INTRODUCTION */}
      <section className="inner-hero">
        <Eyebrow>MEET THE FOUNDER</Eyebrow>

        <h1>
          Michael S.
          <br />
          <em>Taylor.</em>
        </h1>

        <p
          className="inner-lead"
          style={{ marginTop: "26px" }}
        >
          Canadian actor. Founder of March Born Studios.
        </p>
      </section>

      {/* FOUNDER BIO */}
      <section className="about-body section-pad">
        <div className="about-portrait">
          <Image
            src="/Michael%20S.%20Taylor105781-Edit%202.JPG"
            alt="Michael S. Taylor, founder of March Born Studios"
            width={900}
            height={1200}
            priority
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "inherit",
            }}
          />
        </div>

        <div className="about-copy">
          <div className="section-kicker">A LITTLE ABOUT ME</div>

          <h2>
            An actor's
            <br />
            <em>perspective.</em>
          </h2>

          <p style={{ color: "#92979a" }}>
            Michael S. Taylor is a Canadian actor and founder of
            March Born Studios. A graduate of Toronto Film School
            with distinction, his on-camera work includes
            appearances on TLC and Sportsnet.
          </p>

          <p style={{ color: "#92979a" }}>
            Having experienced the audition process firsthand,
            Michael created March Born Studios to give actors a
            professional, thoughtfully equipped environment
            where they can focus on their performance and do
            their best work.
          </p>

          <a
            className="text-link"
            href="https://www.instagram.com/michaelstaylorofficial/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get to know Michael <span>↗</span>
          </a>

          <div className="signature">Michael S. Taylor</div>
          <div className="signature-caption">
            FOUNDER & ACTOR, MARCH BORN STUDIOS
          </div>
        </div>
      </section>

      {/* PROFESSIONAL BACKGROUND */}
      <section className="section-pad" style={{ paddingTop: "20px" }}>
        <div className="section-kicker">
          THE EXPERIENCE BEHIND THE STUDIO
        </div>

        <h2
          style={{
            fontFamily: "Manrope, sans-serif",
            fontWeight: 500,
            fontSize: "clamp(34px, 4.5vw, 55px)",
            letterSpacing: "-0.07em",
            margin: "28px 0 40px",
          }}
        >
          The journey so far.
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px",
          }}
        >
          {/* GRADUATION PHOTO */}
          <div style={{ flex: "1 1 280px", minWidth: 0 }}>
            <div
              style={{
                height: "320px",
                position: "relative",
                overflow: "hidden",
                borderRadius: "inherit",
              }}
            >
              <Image
                src="/Michael%20S%20Taylor%20Grad.jpg"
                alt="Michael S. Taylor at his Toronto Film School graduation"
                fill
                sizes="(max-width: 650px) 100vw, 50vw"
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </div>

            <div className="section-kicker" style={{ marginTop: "22px" }}>
              EDUCATION
            </div>
            <h3 style={{ fontFamily: "Manrope, sans-serif" }}>
              Toronto Film School
            </h3>
            <p style={{ fontSize: "12px", color: "#777b7e" }}>
              Acting for Film, TV & Theatre · Graduate with Distinction
            </p>
          </div>

          {/* TLC BTS PHOTO */}
          <div style={{ flex: "1 1 280px", minWidth: 0 }}>
            <div
              style={{
                height: "320px",
                position: "relative",
                overflow: "hidden",
                borderRadius: "inherit",
              }}
            >
              <Image
                src="/TLC%20BTS.JPEG"
                alt="Michael S. Taylor behind the scenes on a TLC production"
                fill
                sizes="(max-width: 650px) 100vw, 50vw"
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </div>

            <div className="section-kicker" style={{ marginTop: "22px" }}>
              ON-CAMERA EXPERIENCE
            </div>
            <h3 style={{ fontFamily: "Manrope, sans-serif" }}>
              Film & Television
            </h3>
            <p style={{ fontSize: "12px", color: "#777b7e" }}>
              Appearances on TLC and Sportsnet.
            </p>
          </div>
        </div>
      </section>

      {/* PERSONAL APPROACH */}
      <section className="about-manifesto">
        <div className="section-kicker">A PERSONAL APPROACH</div>

        <blockquote>
          I'm not here to take over your audition.
          <br />
          <em>We've got your back.</em>
        </blockquote>

        <p>
          Every actor works differently. Sometimes a fresh
          perspective makes all the difference. Sometimes
          the best thing a reader can do is step back and
          let the work happen.
        </p>
      </section>

    </div>
  );
}
