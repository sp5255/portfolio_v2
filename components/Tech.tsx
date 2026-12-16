import { TECH } from "@/lib/data";
import { Reveal, RevealLines, StaggerGroup, StaggerItem } from "./motion";

export default function Tech() {
  return (
    <section className="section">
      <Reveal y={10}>
        <div className="eyebrow">{"// 05. TECHNOLOGY ECOSYSTEM"}</div>
      </Reveal>
      <RevealLines lines={["Connected capabilities."]} />
      <StaggerGroup className="architecture" stagger={0.07}>
        <StaggerItem className="node accent mb-2">Frontend engineering</StaggerItem>
        <div className="flowrow">
          {TECH.map((t) => (
            <StaggerItem className="node" key={t}>
              {t}
            </StaggerItem>
          ))}
        </div>
      </StaggerGroup>
    </section>
  );
}
