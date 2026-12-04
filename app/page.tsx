import Image from "next/image";
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "Web Design Auckland | Sharpsites",
    description:
        "Your business deserves a sharper online presence. Sharpsites designs and builds professional websites for Auckland, North Shore and New Zealand businesses.",
    alternates: { canonical: "/" },
};
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
    SiteShell,
    SectionLabel,
    ActionLink,
} from "@/components/site/site-shell";
import {
    CTASection,
    SectionIntro,
    ServiceCards,
    ProjectGrid,
    Principles,
    ProcessSection,
} from "@/components/site/sections";
import { HeroCarousel } from "@/components/site/hero-carousel";

export default function HomePage() {
    return (
        <SiteShell>
            <main>
                <section className="page-container hero">
                    <div className="hero-copy">
                        <div className="eyebrow">NEW ZEALAND WEB DESIGN & DEVELOPMENT</div>
                        <h1>
                            Your business deserves a <em>sharper</em> online presence.
                        </h1>
                        <p>
                            We design and build professional websites that help New Zealand
                            businesses stand out, connect with customers and grow.
                        </p>
                        <div className="hero-actions">
                            <ActionLink />
                            <Link href="/work" className="text-link">
                                View our work <ArrowUpRight size={16} />
                            </Link>
                        </div>
                        <div className="hero-note">
                            Designed for your business. Built for your growth.
                        </div>
                    </div>
                    <HeroCarousel />
                    <div className="hero-scroll">SCROLL TO EXPLORE</div>
                </section>
                <section className="section section-white">
                    <div className="page-container">
                        <SectionIntro
                            eyebrow="A GOOD PLACE TO START"
                            title="Good websites do more than look good."
                            copy="They give people confidence, answer the right questions and make the next step feel easy."
                        />
                        <Principles />
                    </div>
                </section>
                <section className="section">
                    <div className="page-container">
                        <SectionIntro
                            eyebrow="WHAT WE DO"
                            title="Everything your business needs to grow online."
                            copy="From a clearer first impression to a store that sells, the right digital pieces make your business easier to choose."
                            link={{ label: "Explore all services", href: "/services" }}
                        />
                        <ServiceCards />
                    </div>
                </section>
                <section className="section section-white">
                    <div className="page-container two-col">
                        <div className="editorial-image">
                            <Image
                                src="/studio-concept.png"
                                alt="Sunlit architectural interior representing thoughtful, purposeful design"
                                fill
                                sizes="(max-width: 680px) 90vw, 45vw"
                            />
                            <span className="editorial-image-note">
                                A SHARPER PRESENCE, BY DESIGN
                            </span>
                        </div>
                        <div className="editorial-copy">
                            <SectionLabel>WHY SHARP SITES</SectionLabel>
                            <h2>
                                Clear thinking.
                                <br />
                                Careful craft.
                            </h2>
                            <p>
                                Your website should work as hard as you do. We pair considered
                                design with practical development to create a useful,
                                professional home for your business online.
                            </p>
                            <div className="editorial-points">
                                <div>
                                    <strong>Purposeful design</strong>
                                    <span>Every page has a job to do.</span>
                                </div>
                                <div>
                                    <strong>Performance first</strong>
                                    <span>Fast, responsive and built with care.</span>
                                </div>
                                <div>
                                    <strong>Built around you</strong>
                                    <span>Fit for your business, not a template.</span>
                                </div>
                                <div>
                                    <strong>Support beyond launch</strong>
                                    <span>A helpful partner for what comes next.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section section-soft">
                    <div className="page-container">
                        <SectionIntro
                            eyebrow="A GOOD PROCESS MAKES GOOD WORK"
                            title="From first conversation to live website."
                        />
                        <ProcessSection />
                    </div>
                </section>
                <section className="section section-white">
                    <div className="page-container">
                        <SectionIntro
                            eyebrow="SELECTED CONCEPTS"
                            title="Websites built to make an impression."
                            copy="Four original demonstration concepts. Each one explores a distinct brand, audience and digital experience."
                            link={{ label: "See all concept projects", href: "/work" }}
                        />
                        <ProjectGrid limit={4} />
                        <p className="concept-disclaimer">
                            Every project shown is a concept demonstration design—not client
                            work.
                        </p>
                    </div>
                </section>
                <CTASection />
            </main>
        </SiteShell>
    );
}
