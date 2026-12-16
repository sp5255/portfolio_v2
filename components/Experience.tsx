import { JOBS } from "@/lib/data";
import { Reveal, RevealLines } from "./motion";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <Reveal y={10}>
        <div className="eyebrow">{"// 04. PROFESSIONAL TIMELINE"}</div>
      </Reveal>
      <RevealLines lines={["Experience graph."]} />
      {JOBS.map((j, i) => (
        <Reveal className="job" key={j.company} delay={i * 0.1}>
          <div>
            <strong>{j.period}</strong>
            <br />
            <small>{j.place}</small>
          </div>
          <div>
            <h3>{j.company}</h3>
            <div className="eyebrow">{j.role}</div>
            <p>{j.desc}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
