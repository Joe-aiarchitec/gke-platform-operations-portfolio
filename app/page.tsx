"use client";

import { useState } from "react";

const environments = {
  demo: {
    label: "DEMO",
    color: "var(--cyan)",
    summary: "Fast feedback for delivery validation",
    details: ["Helm values isolated by environment", "Readiness/liveness probes", "Render gate before release"],
  },
  stage: {
    label: "STAGE",
    color: "var(--lime)",
    summary: "Production-like release confidence",
    details: ["Resource requests and limits", "HPA behavior review", "Gateway and route validation"],
  },
  prod: {
    label: "PROD",
    color: "var(--violet)",
    summary: "Reliable operation with reversible change",
    details: ["Rolling rollout and rollback checks", "Alert and dashboard coverage", "Traffic and capacity observation"],
  },
};

const trafficModes = {
  http: {
    title: "HTTP / L7 request path",
    path: ["Client", "Google Gateway / L7", "NGINX", "Kubernetes Service", "Workload"],
    note: "A layered boundary keeps route ownership, timeouts, headers, and backend health observable.",
  },
  websocket: {
    title: "WebSocket / long-connection path",
    path: ["Client", "Load Balancer / L4", "NGINX", "Kubernetes Service", "Connection workload"],
    note: "Long-lived connections can follow a dedicated L4-oriented path while preserving explicit health and capacity signals.",
  },
};

export default function Home() {
  const [environment, setEnvironment] = useState<keyof typeof environments>("prod");
  const [trafficMode, setTrafficMode] = useState<keyof typeof trafficModes>("http");
  const activeEnvironment = environments[environment];
  const activeTraffic = trafficModes[trafficMode];

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <section className="hero shell" id="top">
        <nav aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="GKE Platform Operations Reference home">
            <span className="brand-mark">◎</span>
            <span>GKE / SRE</span>
          </a>
          <a className="nav-link" href="#reference">Open reference</a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">SANITIZED DEVOPS / SRE PORTFOLIO</p>
            <h1>GKE Platform<br /><span>Operations Reference</span></h1>
            <p className="lede">
              A production-oriented operating model for Kubernetes environments: release controls,
              traffic boundaries, observability, and maintenance that is designed to be reversible.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#reference">Explore the operating model <span>↓</span></a>
              <span className="availability"><i /> Available for remote platform work</span>
            </div>
          </div>
          <div className="hero-panel" aria-label="Platform operations signals">
            <div className="panel-topline"><span>LIVE REFERENCE</span><span className="status-dot">SANITIZED</span></div>
            <div className="signal-grid">
              <div className="signal-card"><span className="signal-icon cyan">01</span><strong>3</strong><small>delivery environments</small></div>
              <div className="signal-card"><span className="signal-icon lime">02</span><strong>L4 / L7</strong><small>traffic design paths</small></div>
              <div className="signal-card"><span className="signal-icon violet">03</span><strong>4</strong><small>operational pillars</small></div>
            </div>
            <div className="pulse-line"><span /><span /><span /><span /><span /></div>
            <p>Original examples only. No employer code, domains, credentials, IP addresses, or production configuration.</p>
          </div>
        </div>
      </section>

      <section className="principles shell" id="reference">
        <div className="section-heading">
          <p className="eyebrow">THE OPERATING MODEL</p>
          <h2>Reliability is a <em>system</em>,<br />not a single tool.</h2>
        </div>
        <div className="principle-grid">
          <article><span>01 / DELIVERY</span><h3>Environment-aware releases</h3><p>Helm-managed DEMO, STAGE, and PROD settings keep deployment variation intentional, reviewable, and render-tested.</p></article>
          <article><span>02 / TRAFFIC</span><h3>Explicit connection boundaries</h3><p>Gateway, NGINX, Services, and workloads have defined responsibilities so cross-layer issues are easier to isolate.</p></article>
          <article><span>03 / SIGNALS</span><h3>Actionable observability</h3><p>Metrics, dashboards, alerts, logs, and target health are combined to distinguish resource saturation from application failure.</p></article>
          <article><span>04 / CHANGE</span><h3>Maintained rollback paths</h3><p>Maintenance controls, staged changes, validation checks, and fast reversal are treated as part of normal operations.</p></article>
        </div>
      </section>

      <section className="interactive-shell shell">
        <div className="environment-card">
          <div className="section-heading compact">
            <p className="eyebrow">RELEASE CONTROLS</p>
            <h2>One chart.<br /><em>Three operating contexts.</em></h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Environment selection">
            {Object.entries(environments).map(([key, item]) => (
              <button key={key} role="tab" aria-selected={environment === key} className={environment === key ? "active" : ""} onClick={() => setEnvironment(key as keyof typeof environments)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="environment-content">
            <div className="env-visual" style={{ "--environment-color": activeEnvironment.color } as React.CSSProperties}>
              <div className="env-ring ring-one" /><div className="env-ring ring-two" /><div className="env-core">{activeEnvironment.label}</div>
            </div>
            <div className="env-details">
              <p className="eyebrow" style={{ color: activeEnvironment.color }}>{activeEnvironment.label} PROFILE</p>
              <h3>{activeEnvironment.summary}</h3>
              <ul>{activeEnvironment.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </div>
        </div>

        <div className="traffic-card">
          <div className="traffic-heading">
            <div><p className="eyebrow">TRAFFIC REASONING</p><h2>{activeTraffic.title}</h2></div>
            <div className="mode-toggle" aria-label="Traffic mode selection">
              <button className={trafficMode === "http" ? "active" : ""} onClick={() => setTrafficMode("http")}>HTTP</button>
              <button className={trafficMode === "websocket" ? "active" : ""} onClick={() => setTrafficMode("websocket")}>WebSocket</button>
            </div>
          </div>
          <div className="traffic-route" aria-label={activeTraffic.title}>
            {activeTraffic.path.map((node, index) => <div className="route-node" key={node}><span>{String(index + 1).padStart(2, "0")}</span><strong>{node}</strong>{index < activeTraffic.path.length - 1 && <i aria-hidden="true">→</i>}</div>)}
          </div>
          <p className="traffic-note">{activeTraffic.note}</p>
        </div>
      </section>

      <section className="evidence shell">
        <div className="section-heading compact"><p className="eyebrow">WHAT THE REFERENCE CONTAINS</p><h2>Reviewable artifacts,<br /><em>not vague claims.</em></h2></div>
        <div className="artifact-list">
          <div><span>01</span><strong>Helm chart and environment values</strong><small>Templates, resource boundaries, probes, HPA, and DEMO/STAGE/PROD overlays.</small></div>
          <div><span>02</span><strong>CI render gates</strong><small>Lint and render checks used before a deployment is considered.</small></div>
          <div><span>03</span><strong>Traffic architecture notes</strong><small>Gateway/L7 → NGINX → Service operating boundary and troubleshooting context.</small></div>
          <div><span>04</span><strong>Prometheus alert examples</strong><small>Availability, CPU throttling, and memory pressure signals with operational intent.</small></div>
          <div><span>05</span><strong>Maintenance and rollback runbook</strong><small>Verification steps and a deliberately fast recovery path.</small></div>
        </div>
      </section>

      <footer className="shell">
        <div><span className="brand-mark">◎</span><strong>Su Jia Cheng</strong><p>DevOps / SRE / Platform Engineer · Taiwan · Remote</p></div>
        <p className="footer-note">This is a newly written and sanitized technical reference.<br />It demonstrates operating patterns, not an employer environment.</p>
      </footer>
    </main>
  );
}
