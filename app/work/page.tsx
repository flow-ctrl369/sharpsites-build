import type { Metadata } from "next";
import {
    SiteShell,
    SectionLabel,
    ActionLink,
} from "@/components/site/site-shell";
import {
    ProjectGrid,
    CTASection,
    SectionIntro,
} from "@/components/site/sections";
export const metadata: Metadata = {
    title: "Our Work | Website Design Concepts",
    description:
        "Explore original demonstration website concepts for hospitality, home services, professional services and e-commerce. Designed by Sharpsites in Auckland, New Zealand.",
    alternates: { canonical: "/work" },
};
export default function WorkPage() {
    return (
        <SiteShell>
            <main className="page-container">
                <section className="inner-hero">
                    <SectionLabel>PORTFOLIO · DEMONSTRATION CONCEPTS</SectionLabel>
                    <h1>
                        Distinct ideas.
                        <br />
                        <em>Made for the screen.</em>
                    </h1>
                    <p>
                        Four original directions for four different kinds of business. These
                        concept projects show how we approach brand, layout and the customer
                        journey.
                    </p>
                    <div className="inner-hero-meta">
                        <span>04 / CONCEPT PROJECTS</span>
                        <ActionLink>Have a project in mind?</ActionLink>
                    </div>
                </section>
                <section className="services-page-grid">
                    <SectionIntro
                        eyebrow="THE WORK"
                        title="Good digital work starts with understanding."
                        copy="Each demonstration is clearly labelled. No client projects or results are implied."
                    />
                    <ProjectGrid />
                </section>
            </main>
            <CTASection
                title="Your business could be next."
                copy="Let’s turn your ideas into a clear, confident digital presence."
            />
        </SiteShell>
    );
}
