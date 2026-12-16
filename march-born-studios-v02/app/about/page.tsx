import { Eyebrow } from "@/components/eyebrow";

export default function About() {
  return (
    <div className="inner-page">
      <section className="inner-hero">
        <Eyebrow>THE PERSON BEHIND THE CAMERA</Eyebrow>
        <h1>A little more<br /><em>human.</em></h1>
        <p className="inner-lead">March Born Studios is built around a simple belief: the work matters, and so does the person doing it.</p>
      </section>
      <section className="about-body section-pad">
        <div className="about-portrait">
          <div className="portrait-placeholder"><span>MICHAEL S. TAYLOR</span><small>FOUNDER & ACTOR · PORTRAIT TO COME</small></div>
        </div>
        <div className="about-copy">
          <div className="section-kicker">MEET YOUR READER</div>
          <h2>I'm Michael.<br /><em>I've got your back.</em></h2>
          <p>I know what it's like to care a lot about an audition. I also know how much harder it can feel when you're trying to do everything yourself — finding a reader, setting up the space, making the choices, and then reviewing your own work.</p>
          <p>I started March Born Studios to make that process feel more collaborative. I want you to walk in, settle in, and have someone genuinely invested in helping you get the best out of the time we have together.</p>
          <p>My approach is personal and sometimes unorthodox. I'll always let you find your footing first. From there, I can offer another perspective, suggest a different interpretation, or help you try something unexpected. If you're already in a great place, I'll know when to step back.</p>
          <p>I'm not here to take over your audition. I'm here to be part of your team.</p>
          <div className="signature">Michael S. Taylor</div>
          <div className="signature-caption">FOUNDER & ACTOR, MARCH BORN STUDIOS</div>
        </div>
      </section>
      <section className="about-manifesto">
        <div className="section-kicker">A GUIDING THOUGHT</div>
        <blockquote>We learn the rules<br />so we can eventually<br /><em>break them.</em></blockquote>
        <p>Creative work needs craft. It also needs curiosity, trust, and the freedom to try something new.</p>
      </section>
    </div>
  );
}
