import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, MoveUpRight } from "lucide-react";

const serviceLinks = [
  ["Website design", "/services/website-design"],
  ["Website development", "/services/website-development"],
  ["Website redesign", "/services/website-design#redesign"],
  ["E-commerce", "/services/ecommerce"],
  ["SEO", "/services/seo"],
  ["Maintenance", "/services/maintenance"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Sharpsites home">
          <Image
            className="brand-logo"
            src="/ss-logo.png"
            alt=""
            width={880}
            height={460}
            priority
          />
          <span>SHARPSITES</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <div className="nav-dropdown">
            <Link href="/services">
              Services <span className="chevron">⌄</span>
            </Link>
            <div className="dropdown-panel">
              {serviceLinks.map(([name, href]) => (
                <Link key={href} href={href}>
                  {name}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
          <Link href="/work">Our work</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/get-a-quote" className="header-cta">
          Get a free quote <ArrowUpRight size={16} />
        </Link>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <Menu />
          </summary>
          <div className="mobile-panel">
            {[
              ["Home", "/"],
              ["Services", "/services"],
              ["Our work", "/work"],
              ["About", "/about"],
              ["Contact", "/contact"],
              ["Get a free quote", "/get-a-quote"],
            ].map(([name, href]) => (
              <Link key={href} href={href}>
                {name}
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const contactEmail = process.env.CONTACT_EMAIL;
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <Image
              className="brand-logo"
              src="/ss-logo.png"
              alt=""
              width={880}
              height={460}
            />
            <span>SHARPSITES</span>
          </Link>
          <p>
            Professional websites.
            <br />
            Built for business.
          </p>
          <span className="footer-location">
            Auckland, New Zealand · Working nationwide
          </span>
        </div>
        <div className="footer-col">
          <span className="footer-label">Explore</span>
          <Link href="/services">Services</Link>
          <Link href="/work">Our work</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <span className="footer-label">What we do</span>
          {serviceLinks.map(([name, href]) => (
            <Link key={href} href={href}>
              {name}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <span className="footer-label">Have a project in mind?</span>
          <p>
            Tell us a little about it.
            <br />
            We&apos;ll take it from there.
          </p>
          {contactEmail && (
            <a className="footer-email" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          )}
          <Link href="/get-a-quote" className="footer-cta">
            Start a project <MoveUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Sharpsites. All rights reserved.</span>
        <div>
          <Link href="/privacy-policy">Privacy policy</Link>
          <span>Independent studio · Aotearoa New Zealand</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span />
      {children}
    </div>
  );
}

export function ActionLink({
  href = "/get-a-quote",
  children = "Get a free quote",
  light = false,
}: {
  href?: string;
  children?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link href={href} className={`button-link${light ? " button-light" : ""}`}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
