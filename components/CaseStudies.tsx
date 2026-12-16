import { CASES, DSL_STEPS } from "@/lib/data";
import {
  FillBar,
  Reveal,
  RevealLines,
  StaggerGroup,
  StaggerItem,
} from "./motion";

function PerformanceMock() {
  return (
    <Reveal className="mock" y={20}>
      <div className="mockbar">
        <span>BUILD ANALYSIS / ILLUSTRATIVE</span>
        <span>BEFORE → AFTER</span>
      </div>
      <div className="flex justify-between items-end">
        <div>
          <div className="eyebrow">Initial bundle</div>
          <div className="metric">2.0 MB</div>
        </div>
        <div className="text-right">
          <div className="eyebrow">Optimized</div>
          <div className="metric accent">0.8–0.9 MB</div>
        </div>
      </div>
      <FillBar pct={100} />
      <FillBar pct={43} delay={0.3} />
      <div className="flex justify-between text-xs muted">
        <span>Original payload</span>
        <span>Reduced payload</span>
      </div>
      <div className="mt-4 text-center">
        <span className="tag">~55–60% reduction</span>
      </div>
    </Reveal>
  );
}

function DslMock() {
  return (
    <StaggerGroup className="mock" stagger={0.14}>
      <StaggerItem className="mockbar">
        <span>AI TEST CREATION / CONCEPT</span>
        <span className="accent">● Workflow</span>
      </StaggerItem>
      <StaggerItem className="chatline">
        Create a login test and verify the dashboard.
      </StaggerItem>
      <StaggerItem className="arrow">↓ AI interpretation</StaggerItem>
      <StaggerItem className="panel">
        <div className="eyebrow mb-2">Editable DSL output</div>
        <StaggerGroup className="text-xs font-mono leading-loose" stagger={0.18} delay={0.5}>
          {DSL_STEPS.map((s, i) => (
            <StaggerItem key={s}>
              {String(i + 1).padStart(2, "0")} {s}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </StaggerItem>
      <StaggerItem className="flex justify-between mt-3 text-xs muted">
        <span>Natural language</span>
        <span>Editable commands</span>
      </StaggerItem>
    </StaggerGroup>
  );
}

function ArchitectureMock() {
  return (
    <StaggerGroup className="mock" stagger={0.1}>
      <StaggerItem className="mockbar">
        <span>SHARED UI ECOSYSTEM</span>
        <span>CONCEPT</span>
      </StaggerItem>
      <div className="grid2">
        <StaggerItem className="node">Reusable hooks</StaggerItem>
        <StaggerItem className="node">UI components</StaggerItem>
        <StaggerItem className="node">Shared React package</StaggerItem>
        <StaggerItem className="node">Product integrations</StaggerItem>
      </div>
      <StaggerItem className="arrow">↓</StaggerItem>
      <StaggerItem className="node accent">4+ BrowserStack products</StaggerItem>
    </StaggerGroup>
  );
}

const MOCKS = {
  performance: PerformanceMock,
  dsl: DslMock,
  architecture: ArchitectureMock,
} as const;

export default function CaseStudies() {
  return (
    <section className="section" id="work">
      <Reveal y={10}>
        <div className="eyebrow">{"// 02. SYSTEM CASE FILES"}</div>
      </Reveal>
      <RevealLines lines={["Three engineering challenges."]} />
      {CASES.map((c) => {
        const Mock = MOCKS[c.mock];
        return (
          <Reveal as="article" className="case" key={c.n}>
            <div className="casehead">
              <span className="number">{c.n} / CASE STUDY</span>
              <span className="eyebrow">Professional work</span>
            </div>
            <h3 className="mt-3">{c.title}</h3>
            <p>{c.desc}</p>
            <Mock />
            <div className="eyebrow mt-3">{c.focus}</div>
          </Reveal>
        );
      })}
    </section>
  );
}
