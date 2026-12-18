
import { Eyebrow } from "@/components/eyebrow";

export default function BookPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero">
        <Eyebrow>BOOK YOUR SESSION</Eyebrow>

        <h1>
          Your audition.
          <br />
          <em>Your moment.</em>
        </h1>

        <p className="inner-lead">
          Choose your session and let's get to work.
        </p>
      </section>

      <section
        className="section-pad"
        style={{
          paddingTop: "20px",
          paddingBottom: "100px",
        }}
      >
        <div
          style={{
            width: "100%",
            minHeight: "900px",
            overflow: "hidden",
            borderRadius: "16px",
            background: "#fff",
          }}
        >
          <iframe
            src="https://marchbornstudios.as.me/"
            title="March Born Studios appointment booking"
            width="100%"
            height="900"
            frameBorder="0"
            style={{
              border: "none",
              display: "block",
              width: "100%",
            }}
          />
        </div>

        <p style={{ textAlign: "center", marginTop: "28px" }}>
          Having trouble booking?{" "}
          <a
            className="text-link"
            href="https://marchbornstudios.as.me/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the booking page separately ↗
          </a>
        </p>
      </section>
    </main>
  );
}
