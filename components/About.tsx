import { Reveal, RevealLines } from "./motion";

export default function About() {
  return (
    <section className="section" id="about">
      <Reveal y={10}>
        <div className="eyebrow">{"// 01. ENGINEERING PHILOSOPHY"}</div>
      </Reveal>
      <RevealLines lines={["Think in systems.", "Build for people."]} />
      <Reveal delay={0.2}>
        <p className="muted text-sm leading-relaxed">
          My approach combines component architecture, predictable state
          management, performance awareness and a focus on the user-facing
          outcome. I work across the frontend stack and collaborate with product
          and engineering teams to solve practical problems.
        </p>
      </Reveal>
    </section>
  );
}
