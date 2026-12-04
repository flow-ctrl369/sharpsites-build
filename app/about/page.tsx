import type { Metadata } from "next";
import Image from "next/image";
import {
    SiteShell,
    SectionLabel,
    ActionLink,
} from "@/components/site/site-shell";
import { CTASection } from "@/components/site/sections";
export const metadata: Metadata = {
    title: "About Sharpsites | Web Design for New Zealand Businesses",
    description:
        "Learn about Sharpsites’ practical, business-focused approach to accessible website design and development in Auckland and across New Zealand.",
    alternates: { canonical: "/about" },
};
export default function AboutPage() {
    return (
        <SiteShell>
            <main className="page-container">
                <section className="inner-hero">
                    <SectionLabel>ABOUT SHARP SITES</SectionLabel>
                    <h1>
                        Helping businesses build a <em>stronger presence</em> online.
                    </h1>
                    <p>
                        Professional websites should feel within reach. Our approach brings
                        thoughtful design, modern technology and clear communication
                        together—whether it's your first project idea or one that's been on the shlef for a while, we aim to help make your idea a reality in the shortest amount of time.
                    </p>
                    <div className="inner-hero-meta">
                        <span>THOUGHTFUL BY DESIGN</span>
                        <span>AUCKLAND · AOTEAROA NEW ZEALAND</span>
                    </div>
                </section>
                <section className="content-section">
                    <div className="about-columns">
                        <p className="about-statement">
                            Good digital work is less about being loud. It’s about being
                            clear, useful and true to the business behind it.
                        </p>
                        <div>
                            <p>
                                Sharpsites works with New Zealand small businesses, sole
                                traders, startups and established teams to create websites that
                                make a confident first impression and help our clients take a
                                useful next step.
                            </p>
                            <p>
                                Every project starts with listening. We ask what matters to your
                                customers, what your business needs and what a sensible website
                                can do. Then we turn that into an agreed plan, a considered
                                design and a reliable build.
                            </p>
                            <p>
                                We keep things transparent, explain technical choices in plain
                                language and stay available for the practical details after
                                launch.
                            </p>
                        </div>
                    </div>
                </section>
                <section className="content-section section-white">
                    <div className="about-columns">
                        <div className="editorial-image">
                            <Image
                                src="/about-us.png"
                                alt="Quiet, considered interior representing the Sharpsites design approach"
                                fill
                                sizes="(max-width: 680px) 90vw, 45vw"
                            />
                        </div>
                        <div>
                            <SectionLabel>HOW WE THINK</SectionLabel>
                            <h2 className="about-statement">
                                A website should be a useful part of running your business.
                            </h2>
                            <div className="about-values">
                                <article>
                                    <h3>Accessible by default</h3>
                                    <p>
                                        Clear structure and readable, usable design for more people.
                                    </p>
                                </article>
                                <article>
                                    <h3>Built with purpose</h3>
                                    <p>Technology chosen for the job, not for the trend.</p>
                                </article>
                                <article>
                                    <h3>Open and practical</h3>
                                    <p>
                                        Clear scope, straightforward communication and honest
                                        advice.
                                    </p>
                                </article>
                                <article>
                                    <h3>Made to evolve</h3>
                                    <p>Room to adapt as your offer and customer needs change.</p>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <CTASection />
        </SiteShell>
    );
}
