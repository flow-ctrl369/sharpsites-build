import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check, MoveUpRight } from "lucide-react";
import { ActionLink, SectionLabel } from "./site-shell";
import { projects, services } from "./content";

export function CTASection({
  title = "Ready to give your business a sharper online presence?",
  copy = "Let’s talk about your business and build a website that works as hard as you do.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="cta-section">
      <div className="cta-orbit" />
      <div className="cta-copy">
        <SectionLabel>MAKE YOUR NEXT MOVE</SectionLabel>
        <h2>{title}</h2>
        <p>{copy}</p>
        <ActionLink>Get a free quote</ActionLink>
      </div>
      <span className="cta-number">SS / 2026</span>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  copy,
  link,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="section-intro">
      <div>
        <SectionLabel>{eyebrow}</SectionLabel>
        <h2>{title}</h2>
      </div>
      <div className="intro-side">
        {copy && <p>{copy}</p>}
        {link && (
          <Link className="text-link" href={link.href}>
            {link.label}
            <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}

export function ServiceCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`service-grid${compact ? " service-grid-compact" : ""}`}>
      {services.map((item, index) => (
        <Link
          href={`/services/${item.slug}`}
          className={`service-card service-${item.color}`}
          key={item.slug}
        >
          <div className="service-card-top">
            <span className="service-index">0{index + 1} / 06</span>
            <span className="service-symbol" aria-hidden="true">
              {item.icon}
            </span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.short}</p>
          <span className="service-arrow">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      ))}
      <Link
        href="/services/website-design"
        className="service-card service-blue"
      >
        <div className="service-card-top">
          <span className="service-index">06 / 06</span>
          <span className="service-symbol" aria-hidden="true">
            ↗
          </span>
        </div>
        <h3>Website redesign</h3>
        <p>A more focused, modern experience for your existing website.</p>
        <span className="service-arrow">
          <ArrowUpRight size={17} />
        </span>
      </Link>
    </div>
  );
}

export function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`project-card project-${project.theme}${featured ? " project-featured" : ""}`}
    >
      <div className="project-preview">
        <Image
          src={project.image}
          alt={`${project.name} concept website visual`}
          fill
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 60vw"
              : "(max-width: 768px) 100vw, 45vw"
          }
          className="project-image"
        />
        <div className={`mock-window mock-${project.theme}`}>
          <div className="mock-topbar">
            <span />
            <span />
            <span />
            <i>{project.name.toLowerCase().replaceAll(" ", "")}</i>
            <b>☰</b>
          </div>
          <div className="mock-content">
            <span className="mock-kicker">
              {project.industry.toUpperCase()} · CONCEPT
            </span>
            <strong>{project.tagline}</strong>
            <span className="mock-line" />
            <span className="mock-pill">
              Explore the concept <ArrowUpRight size={12} />
            </span>
          </div>
        </div>
        <div className="mock-phone">
          <div className="phone-speaker" />
          <Image
            src={project.image}
            alt=""
            fill
            sizes="100px"
            className="phone-image"
          />
          <span className="phone-title">{project.tagline}</span>
        </div>
        <span className="concept-tag">
          Concept Project — Demonstration Design
        </span>
        <span className="preview-zoom">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="project-meta">
        <div>
          <span className="project-index">
            {project.number} / {project.industry}
          </span>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
        </div>
        <ArrowUpRight className="project-meta-arrow" size={21} />
      </div>
    </Link>
  );
}

export function ProjectGrid({ limit }: { limit?: number }) {
  const items = limit ? projects.slice(0, limit) : projects;
  return (
    <div className="project-grid">
      {items.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          featured={index === 0}
        />
      ))}
    </div>
  );
}

export function ProcessSection() {
  const steps = [
    [
      "01",
      "Discover",
      "We get to know your business, your customers and what a useful website needs to do.",
    ],
    [
      "02",
      "Design",
      "We shape the page structure and visual direction around a clear customer journey.",
    ],
    [
      "03",
      "Build",
      "We develop, optimise and test the experience across modern devices and browsers.",
    ],
    [
      "04",
      "Launch",
      "We get your website live, walk you through it and discuss support for what comes next.",
    ],
  ];
  return (
    <div className="process-grid">
      {steps.map(([n, title, copy]) => (
        <article className="process-item" key={n}>
          <span>{n}</span>
          <div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
          <ArrowDownRight size={17} />
        </article>
      ))}
    </div>
  );
}

export function Principles() {
  const items = [
    [
      "01",
      "Professional design",
      "Establish credibility with a polished, considered first impression.",
    ],
    [
      "02",
      "Built for your business",
      "Purposeful layouts and functionality around what you actually need.",
    ],
    [
      "03",
      "Mobile first",
      "A seamless experience for customers wherever they find you.",
    ],
    [
      "04",
      "Built to grow",
      "Solid performance and structure with room for the next chapter.",
    ],
  ];
  return (
    <div className="principle-list">
      {items.map(([n, t, c]) => (
        <article className="principle" key={n}>
          <span className="principle-num">{n}</span>
          <div>
            <h3>{t}</h3>
            <p>{c}</p>
          </div>
          <Check size={17} />
        </article>
      ))}
    </div>
  );
}

export function ServicePageBody({
  service,
}: {
  service: (typeof services)[number];
}) {
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  return (
    <>
      <section className="service-intro-block">
        <div className="service-intro-main">
          <SectionLabel>{service.eyebrow}</SectionLabel>
          <h2>{service.description}</h2>
        </div>
        <div className="service-intro-aside">
          <p>{service.problem}</p>
          <ActionLink>Talk through your project</ActionLink>
        </div>
      </section>
      <section
        id={service.slug === "website-design" ? "redesign" : undefined}
        className="service-feature-block"
      >
        <div className="service-feature-image">
          <Image
            src={service.image}
            alt={`Visual inspiration for ${service.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
          />
        </div>
        <div className="service-feature-copy">
          <SectionLabel>MADE TO WORK FOR YOU</SectionLabel>
          <h2>Good work starts with a clear plan.</h2>
          <p>
            We keep the process collaborative and practical, so you know what is
            happening and why at every stage.
          </p>
          <ul>
            {service.features.map((f) => (
              <li key={f}>
                <Check size={16} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="service-process-wrap">
        <SectionIntro
          eyebrow="THE WAY WE WORK"
          title="Thoughtful from the first conversation."
        />
        <ProcessSection />
      </section>
      <section className="service-faq">
        <SectionLabel>GOOD TO KNOW</SectionLabel>
        <h2>Questions, answered.</h2>
        <div className="faq-list">
          {service.faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="related-services">
        <SectionIntro eyebrow="KEEP EXPLORING" title="More ways we can help." />
        <div className="related-row">
          {related.map((s) => (
            <Link href={`/services/${s.slug}`} key={s.slug}>
              {s.title}
              <MoveUpRight size={17} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
