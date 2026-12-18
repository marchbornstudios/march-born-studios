
import { Eyebrow } from "@/components/eyebrow";

export default function BookPage() {
  return (
    <main
      className="inner-page"
      style={{
        background:
          "linear-gradient(120deg, #1a1d20 0%, #222629 55%, #171a1c 100%)",
        color: "#f5f5f2",
        minHeight: "100vh",
      }}
    >
      <section className="inner-hero">
        <Eyebrow>BOOK YOUR SESSION</Eyebrow>

        <h1>
          Select Your
          <br />
          <em>Session.</em>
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
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            minHeight: "900px",
            overflow: "hidden",
            borderRadius: "16px",
            background: "#fff",
            boxShadow: "0 25px 70px rgba(0,0,0,.22)",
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

        <p
          style={{
            textAlign: "center",
            marginTop: "28px",
            color: "rgba(255,255,255,.65)",
            fontSize: "12px",
          }}
        >
          Having trouble booking?{" "}
          <a
            className="text-link"
            href="https://marchbornstudios.as.me/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#f5f5f2",
              borderColor: "rgba(255,255,255,.35)",
            }}
          >
            Open the booking page separately ↗
          </a>
        </p>
      </section>
    </main>
  );
}
