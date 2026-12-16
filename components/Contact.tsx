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
          <span className="accent">meaningful.</span>,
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
        </div>
      </Reveal>
    </div>
  );
}
