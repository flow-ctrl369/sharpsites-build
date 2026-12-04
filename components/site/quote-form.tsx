"use client";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import { ActionLink } from "./site-shell";
const labels = ["Business", "Services", "Project", "Contact", "Review"];
const choices = [
    "New website",
    "Website redesign",
    "E-commerce",
    "Landing page",
    "SEO",
    "Maintenance",
    "Other",
];
type FormData = {
    business: string;
    contact: string;
    industry: string;
    website: string;
    services: string[];
    description: string;
    budget: string;
    timeframe: string;
    email: string;
    phone: string;
    websiteField: string;
};
const initial: FormData = {
    business: "",
    contact: "",
    industry: "",
    website: "",
    services: [],
    description: "",
    budget: "",
    timeframe: "",
    email: "",
    phone: "",
    websiteField: "",
};
export function QuoteForm() {
    const [step, setStep] = useState(0);
    const [form, setForm] = useState<FormData>(initial);
    const [error, setError] = useState("");
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const update = (key: keyof FormData, value: string) =>
        setForm((current) => ({ ...current, [key]: value }));
    const toggle = (item: string) =>
        setForm((current) => ({
            ...current,
            services: current.services.includes(item)
                ? current.services.filter((x) => x !== item)
                : [...current.services, item],
        }));
    function next() {
        setError("");
        if (
            step === 0 &&
            (!form.business.trim() || !form.contact.trim() || !form.industry)
        ) {
            setError(
                "Please complete your business name, contact name and industry.",
            );
            return;
        }
        if (step === 1 && !form.services.length) {
            setError("Choose at least one service to continue.");
            return;
        }
        if (step === 2 && (!form.description.trim() || !form.timeframe)) {
            setError("Add a short project description and choose a timeframe.");
            return;
        }
        if (step === 3 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            setError("Enter a valid email address so we can reply.");
            return;
        }
        setStep((s) => Math.min(4, s + 1));
    }
    async function submit() {
        setError("");
        setStatus("sending");
        try {
            const response = await fetch("/api/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, type: "Quote request" }),
            });
            const result = await response.json();
            if (!response.ok)
                throw new Error(
                    result.error || "We could not send your enquiry. Please try again.",
                );
            setStatus("sent");
        } catch (e) {
            setError(
                e instanceof Error
                    ? e.message
                    : "We could not send your enquiry. Please try again.",
            );
            setStatus("idle");
        }
    }
    function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const submitter = (e.nativeEvent as SubmitEvent)
            .submitter as HTMLElement | null;
        if (submitter?.dataset.action !== "send") {
            if (step < 4) next();
            return;
        }
        if (step === 4) void submit();
    }
    return (
        <div className="quote-wrap">
            <div className="quote-progress" aria-label={`Step ${step + 1} of 5`}>
                {labels.map((label, index) => (
                    <div
                        className={`quote-step${index === step ? " active" : ""}${index < step ? " done" : ""}`}
                        key={label}
                    >
                        {index < step ? "✓ " : `${String(index + 1).padStart(2, "0")} `}
                        {label}
                    </div>
                ))}
            </div>
            <form className="quote-card" onSubmit={onSubmit} noValidate>
                <input
                    aria-hidden="true"
                    tabIndex={-1}
                    autoComplete="off"
                    className="quote-honeypot"
                    name="websiteField"
                    value={form.websiteField}
                    onChange={(e) => update("websiteField", e.target.value)}
                />
                {status === "sent" ? (
                    <div className="success-panel">
                        <h3>Thanks for reaching out.</h3>
                        <p>
                            Your enquiry was sent successfully. We’ll be in touch using the
                            contact details you provided.
                        </p>
                    </div>
                ) : (
                    <>
                        <h2>
                            {
                                [
                                    "First, the basics.",
                                    "What can we help with?",
                                    "Tell us about the project.",
                                    "How can we reach you?",
                                    "A quick review.",
                                ][step]
                            }
                        </h2>
                        <p>
                            {
                                [
                                    "A little context helps us understand your business.",
                                    "Choose everything that feels relevant.",
                                    "A few details will help us give you a useful response.",
                                    "We’ll only use these details to reply to your enquiry.",
                                    "Check your details before sending.",
                                ][step]
                            }
                        </p>
                        {step === 0 && (
                            <div className="quote-fields">
                                <Field label="Business name *">
                                    <input
                                        required
                                        value={form.business}
                                        onChange={(e) => update("business", e.target.value)}
                                        autoComplete="organization"
                                    />
                                </Field>
                                <Field label="Contact name *">
                                    <input
                                        required
                                        value={form.contact}
                                        onChange={(e) => update("contact", e.target.value)}
                                        autoComplete="name"
                                    />
                                </Field>
                                <Field label="Industry *">
                                    <select
                                        required
                                        value={form.industry}
                                        onChange={(e) => update("industry", e.target.value)}
                                    >
                                        <option value="">Choose an industry</option>
                                        {[
                                            "Trades & home services",
                                            "Hospitality & food",
                                            "Professional services",
                                            "Retail & e-commerce",
                                            "Health & wellbeing",
                                            "Creative & technology",
                                            "Other",
                                        ].map((x) => (
                                            <option key={x}>{x}</option>
                                        ))}
                                    </select>
                                </Field>
                                <Field label="Current website (optional)">
                                    <input
                                        type="url"
                                        placeholder="https://"
                                        value={form.website}
                                        onChange={(e) => update("website", e.target.value)}
                                    />
                                </Field>
                            </div>
                        )}
                        {step === 1 && (
                            <div className="quote-options">
                                {choices.map((item) => (
                                    <label className="quote-option" key={item}>
                                        <input
                                            type="checkbox"
                                            checked={form.services.includes(item)}
                                            onChange={() => toggle(item)}
                                        />
                                        {item}
                                    </label>
                                ))}
                            </div>
                        )}
                        {step === 2 && (
                            <div className="quote-fields">
                                <Field label="Tell us about the project *" wide>
                                    <textarea
                                        required
                                        rows={5}
                                        value={form.description}
                                        onChange={(e) => update("description", e.target.value)}
                                        placeholder="What would you like your website to help you do?"
                                    />
                                </Field>
                                <Field label="Approximate budget (optional)">
                                    <select
                                        value={form.budget}
                                        onChange={(e) => update("budget", e.target.value)}
                                    >
                                        <option value="">Prefer to discuss</option>
                                        {[
                                            "Under NZ$2,500",
                                            "NZ$2,500–5,000",
                                            "NZ$5,000–10,000",
                                            "NZ$10,000+",
                                            "Not sure yet",
                                        ].map((x) => (
                                            <option key={x}>{x}</option>
                                        ))}
                                    </select>
                                </Field>
                                <Field label="Preferred timeframe *">
                                    <select
                                        required
                                        value={form.timeframe}
                                        onChange={(e) => update("timeframe", e.target.value)}
                                    >
                                        <option value="">Choose a timeframe</option>
                                        {[
                                            "As soon as practical",
                                            "Within 1–2 months",
                                            "Within 3–6 months",
                                            "Just exploring",
                                        ].map((x) => (
                                            <option key={x}>{x}</option>
                                        ))}
                                    </select>
                                </Field>
                            </div>
                        )}
                        {step === 3 && (
                            <div className="quote-fields">
                                <Field label="Email address *" wide>
                                    <input
                                        type="email"
                                        required
                                        autoComplete="email"
                                        value={form.email}
                                        onChange={(e) => update("email", e.target.value)}
                                    />
                                </Field>
                                <Field label="Phone (optional)" wide>
                                    <input
                                        type="tel"
                                        autoComplete="tel"
                                        value={form.phone}
                                        onChange={(e) => update("phone", e.target.value)}
                                    />
                                </Field>
                            </div>
                        )}
                        {step === 4 && (
                            <>
                                <div className="quote-review">
                                    <h3>Business</h3>
                                    <p>
                                        {form.business} · {form.contact}
                                        <br />
                                        {form.industry}
                                        {form.website ? ` · ${form.website}` : ""}
                                    </p>
                                </div>
                                <div className="quote-review">
                                    <h3>Services</h3>
                                    <p>{form.services.join(", ")}</p>
                                </div>
                                <div className="quote-review">
                                    <h3>Project</h3>
                                    <p>
                                        {form.description}
                                        <br />
                                        Timeframe: {form.timeframe}
                                        {form.budget ? ` · Budget: ${form.budget}` : ""}
                                    </p>
                                </div>
                                <div className="quote-review">
                                    <h3>Contact</h3>
                                    <p>
                                        {form.email}
                                        {form.phone ? ` · ${form.phone}` : ""}
                                    </p>
                                </div>
                                <p className="form-note">
                                    Your information is used only to respond to your enquiry. See
                                    our <a href="/privacy-policy">privacy policy</a>.
                                </p>
                            </>
                        )}
                        {error && (
                            <p role="alert" className="quote-error">
                                {error}
                            </p>
                        )}
                        <div className="quote-nav">
                            {step > 0 ? (
                                <button
                                    className="text-link"
                                    type="button"
                                    onClick={() => {
                                        setStep((s) => s - 1);
                                        setError("");
                                    }}
                                >
                                    <ArrowLeft size={15} /> Back
                                </button>
                            ) : (
                                <span />
                            )}
                            {step < 4 ? (
                                <button
                                    key="continue"
                                    type="button"
                                    className="button-link"
                                    onClick={next}
                                >
                                    Continue <ArrowRight size={16} />
                                </button>
                            ) : (
                                <button
                                    key="send"
                                    type="submit"
                                    data-action="send"
                                    className="button-link"
                                    disabled={status === "sending"}
                                >
                                    {status === "sending" ? (
                                        <>
                                            <LoaderCircle className="animate-spin" size={15} />
                                            Sending
                                        </>
                                    ) : (
                                        <>
                                            Send enquiry <Check size={15} />
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </>
                )}
            </form>
        </div>
    );
}
function Field({
    label,
    children,
    wide = false,
}: {
    label: string;
    children: React.ReactNode;
    wide?: boolean;
}) {
    return (
        <div className={`form-field${wide ? " wide" : ""}`}>
            <label>{label}</label>
            {children}
        </div>
    );
}
