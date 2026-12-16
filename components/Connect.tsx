import { PROFILE } from "@/lib/data";
import { Reveal, RevealLines, StaggerGroup, StaggerItem } from "./motion";
import React from "react";

export default function Connect() {
  return (
    <section className="section">
      <Reveal y={10}>
        <div className="eyebrow">{"// 03. BUILT SYSTEM / PERSONAL"}</div>
      </Reveal>
      <RevealLines
        lines={[
          <React.Fragment key={"connect"}>
            Connect<span className="accent">_</span>
          </React.Fragment>,
        ]}
      />
      <StaggerGroup className="panel" stagger={0.1}>
        <StaggerItem className="mockbar">
          <span>CONNECT / APPLICATION PREVIEW</span>
          <span className="accent">● UI CONCEPT</span>
        </StaggerItem>
        <div className="grid2">
          <div>
            <StaggerItem className="eyebrow">Conversations</StaggerItem>
            <StaggerItem className="chatline">
              Alex · Are we shipping today?
            </StaggerItem>
            <StaggerItem className="chatline">
              Maya · Just pushed the update.
            </StaggerItem>
            <StaggerItem className="chatline">Sam · Looks good!</StaggerItem>
          </div>
          <div>
            <StaggerItem className="eyebrow">Active conversation</StaggerItem>
            <StaggerItem className="chatline">
              Hey, the new chat flow is ready.
            </StaggerItem>
            <StaggerItem className="chatline right">
              Great! Let&apos;s test it.
            </StaggerItem>
            <StaggerItem className="chatline">
              Online · Message history synced
            </StaggerItem>
          </div>
        </div>
        <StaggerItem className="mockbar mt-3">
          <span>Next.js · TypeScript · MongoDB</span>
          <span>WebSockets</span>
        </StaggerItem>
      </StaggerGroup>
      <Reveal delay={0.1}>
        <p className="muted text-xs leading-relaxed" style={{ marginTop: 14 }}>
          A real-time messaging application with authentication, persistent
          conversations, online/offline presence, user search and separate
          frontend/backend CI workflows.
        </p>
        <div className="actions">
          <a
            className="action"
            href={PROFILE.connectDemo}
            target="_blank"
            rel="noopener"
          >
            Open live demo ↗
          </a>
          <a
            className="action secondary"
            href={PROFILE.connectSource}
            target="_blank"
            rel="noopener"
          >
            View source ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}
