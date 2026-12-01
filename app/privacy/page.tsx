import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Kindled Co",
  description: "How Kindled Co collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "Who we are",
    body: [
      "Kindled Co is a web and app development business based on the Sunshine Coast, Queensland, Australia. This policy explains what personal information we collect through kindledco.com.au, why, and what we do with it.",
    ],
  },
  {
    title: "What we collect",
    body: [
      "If you use the contact form, we collect the details you type in: your name, your email address, and your message. If you email us or become a client, we also keep the details you share so we can work with you (for example, project details and invoicing details).",
      "We do not ask for payment details through this website.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your information to reply to your enquiry, provide a quote, deliver and support projects, send invoices, and meet our legal and tax obligations. We do not sell your information, and we do not use it for unrelated marketing.",
    ],
  },
  {
    title: "Who else handles it",
    body: [
      "Contact form messages are sent through Web3Forms, a form service, and delivered to our email inbox. This website is hosted on Vercel. These providers process data on our behalf and may store it outside Australia. We may also use accounting and email tools to run the business.",
    ],
  },
  {
    title: "Cookies and tracking",
    body: [
      "This website does not use advertising cookies or analytics trackers. If that changes, we will update this page.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "Enquiries that don't lead to a project are kept only as long as needed to respond, then deleted. Client and invoice records are kept for the period required by Australian tax and business law.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it (unless we must keep it by law). Use the contact form and we'll respond within a reasonable time.",
      "If you are unhappy with how we've handled your information, tell us first. You can also contact the Office of the Australian Information Commissioner at oaic.gov.au.",
    ],
  },
  {
    title: "Changes to this policy",
    body: ["We may update this policy from time to time. The date below shows when it was last changed."],
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-ink min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold mb-4">Legal</p>
        <h1 className="font-display font-bold text-4xl text-parchment mb-4">Privacy Policy</h1>
        <p className="text-parchment-dim mb-12 text-sm">Last updated: 1 December 2026</p>

        <div className="space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display font-bold text-xl text-parchment mb-3">{s.title}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="text-parchment-dim leading-relaxed mb-3">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <p className="text-parchment-dim mt-12">
          Questions?{" "}
          <Link href="/contact" className="text-gold hover:text-ember transition">
            Get in touch &rarr;
          </Link>
        </p>
      </div>
    </main>
  );
}
