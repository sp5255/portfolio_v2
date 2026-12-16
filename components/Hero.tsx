import { Reveal, RevealLines, StaggerGroup, StaggerItem } from "./motion";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <Reveal y={12}>
          <div className="eyebrow">{"// FRONTEND ENGINEER / 4.5 YRS"}</div>
        </Reveal>
        <RevealLines
          as="h1"
          delay={0.15}
          lines={[
            "Designing",
            <span className="accent" key="s">
              systems.
            </span>,
            "Building",
            "experiences.",
          ]}
        />
        <Reveal delay={0.55}>
          <p>
            Engineering performant frontend architecture, AI-enabled workflows
            and scalable product interfaces.
          </p>
        </Reveal>
        <Reveal delay={0.7}>
          <div className="actions">
            <a className="action" href="#work">
              Inspect the systems ↓
            </a>
          </div>
        </Reveal>
      </div>

      <StaggerGroup className="architecture" stagger={0.12} delay={0.3}>
        <StaggerItem className="mockbar">
          <span>FRONTEND SYSTEM MAP</span>
          <span className="accent">● CONCEPT</span>
        </StaggerItem>
        <StaggerItem className="node">PRODUCT EXPERIENCE</StaggerItem>
        <StaggerItem className="arrow">↓</StaggerItem>
        <div className="flowrow">
          <StaggerItem className="node">React / Next.js</StaggerItem>
          <StaggerItem className="node">TypeScript</StaggerItem>
        </div>
        <StaggerItem className="arrow">↓</StaggerItem>
        <div className="flowrow">
          <StaggerItem className="node">State layer</StaggerItem>
          <StaggerItem className="node">Component layer</StaggerItem>
        </div>
        <StaggerItem className="arrow">↓</StaggerItem>
        <div className="flowrow">
          <StaggerItem className="node">REST / APIs</StaggerItem>
          <StaggerItem className="node">WebSockets</StaggerItem>
        </div>
        <StaggerItem className="arrow">↓</StaggerItem>
        <StaggerItem className="node accent">Reliable product systems</StaggerItem>
      </StaggerGroup>
    </section>
  );
}
