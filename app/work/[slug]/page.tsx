import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/components/site/content";
import {
    SiteShell,
    SectionLabel,
    ActionLink,
} from "@/components/site/site-shell";
import { CTASection, ProjectCard } from "@/components/site/sections";
export function generateStaticParams() {
    return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const p = projects.find((x) => x.slug === slug);
    return p
        ? {
            title: `${p.name} — Concept Website Design`,
            description: p.summary,
            alternates: { canonical: `/work/${slug}` },
        }
        : {};
}
export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const p = projects.find((x) => x.slug === slug);
    if (!p) notFound();
    const next = projects[(projects.indexOf(p) + 1) % projects.length];
    return (
        <SiteShell>
            <main className="page-container">
                <section className="project-detail-hero">
                    <SectionLabel>
                        {p.number} / {p.industry.toUpperCase()} · CONCEPT PROJECT
                    </SectionLabel>
                    <h1>{p.name}</h1>
                    <p>{p.summary}</p>
                    <div className="concept-disclaimer">
                        CONCEPT PROJECT — DEMONSTRATION DESIGN. This is an original
                        portfolio concept, not commissioned client work.
                    </div>
                    <div className="project-detail-facts">
                        <div>
                            <span>INDUSTRY</span>
                            <strong>{p.industry}</strong>
                        </div>
                        <div>
                            <span>PROJECT TYPE</span>
                            <strong>Demonstration design</strong>
                        </div>
                        <div>
                            <span>CAPABILITIES</span>
                            <strong>{p.services.join(" · ")}</strong>
                        </div>
                    </div>
                </section>
                <div className={`project-hero-image mock-${p.theme}`}>
                    <Image
                        src={p.image}
                        alt={`${p.name} concept website design preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 1100px"
                    />
                    <div className="project-detail-mock">
                        <div className="project-detail-mock-copy">
                            <small>{p.industry.toUpperCase()} · NEW ZEALAND</small>
                            <strong>{p.tagline}</strong>
                            <span>Discover the experience ↗</span>
                        </div>
                        <div className="project-detail-mock-photo">
                            <Image src={p.image} alt="" fill sizes="700px" />
                        </div>
                    </div>
                    <div className="detail-phone">
                        <Image src={p.image} alt="" fill sizes="120px" />
                        <span>{p.tagline}</span>
                    </div>
                </div>
                <div className="project-narrative">
                    <article>
                        <SectionLabel>THE CHALLENGE</SectionLabel>
                        <h2>A distinct business needs a clear digital voice.</h2>
                        <p>{p.challenge}</p>
                    </article>
                    <article>
                        <SectionLabel>THE DIRECTION</SectionLabel>
                        <h2>One thoughtful experience, end to end.</h2>
                        <p>
                            {p.solution} {p.details}
                        </p>
                        <div className="palette-row" aria-label="Concept colour palette">
                            {p.palette.map((c) => (
                                <span
                                    key={c}
                                    className="palette-chip"
                                    style={{ backgroundColor: c }}
                                    aria-label={`Color ${c}`}
                                />
                            ))}
                        </div>
                    </article>
                </div>
                <section className="services-page-grid">
                    <div className="section-intro">
                        <div>
                            <SectionLabel>ANOTHER DIRECTION</SectionLabel>
                            <h2>Explore another concept.</h2>
                        </div>
                        <ActionLink href={`/work/${next.slug}`}>
                            View {next.name}
                        </ActionLink>
                    </div>
                    <div className="project-grid">
                        <ProjectCard project={next} />
                    </div>
                </section>
            </main>
            <CTASection
                title="Let’s create something that feels like you."
                copy="Talk to Sharpsites about a website built around your business."
            />
        </SiteShell>
    );
}
