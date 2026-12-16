import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="wordmark footer-wordmark">
            <span className="wordmark-main">MARCH BORN</span>
            <span className="wordmark-sub">STUDIOS</span>
          </Link>
          <p className="footer-note">A better audition starts with a team in your corner.</p>
        </div>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
          <a href="https://march-born-studios.as.me/" target="_blank" rel="noreferrer">Book a session ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} March Born Studios</span>
        <span>Toronto area · By appointment</span>
      </div>
    </footer>
  );
}
