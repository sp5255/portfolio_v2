import { PROFILE } from "@/lib/data";
import { Reveal, RevealLines } from "./motion";

export default function Contact() {
  return (
    <div className="section" id="contact">
      <Reveal y={10}>
        <div className="eyebrow">Have an interesting problem?</div>
      </Reveal>
      <RevealLines
        lines={[
          "Let's build something",
          <span key="meaningful" className="accent">
            meaningful.
          </span>,
        ]}
      />
      <Reveal delay={0.2}>
        <p className="muted text-sm">
          I&apos;m exploring Frontend Engineer, React.js, Next.js and
          frontend-focused Software Engineer opportunities.
        </p>
        <div className="actions">
          <a className="action" href={`mailto:${PROFILE.email}`}>
            Get in touch ↗
          </a>
          <a
            className="action secondary"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener"
          >
            LinkedIn ↗
          </a>
          <a
            className="inline-block rounded border border-(--line) px-5 py-3.5 text-[13px] font-extrabold text-(--fg) transition duration-200 hover:-translate-y-0.5 hover:border-(--accent)"
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View resume (PDF, opens in new tab)"
          >
            View resume ↗
          </a>
        </div>
      </Reveal>
    </div>
  );
}
