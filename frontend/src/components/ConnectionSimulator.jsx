import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Globe2,
  LockKeyhole,
  Play,
  Radio,
  RotateCcw,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Waypoints,
  Wifi,
} from "lucide-react";
import { simulateConnection } from "../api/client.js";

const stepIcons = {
  DHCP: Wifi,
  DNS: Radio,
  IP: Waypoints,
  TCP: Waypoints,
  TLS: LockKeyhole,
  HTTPS: Globe2,
};

const stepColors = {
  DHCP: "step-mint",
  DNS: "step-violet",
  IP: "step-amber",
  TCP: "step-blue",
  TLS: "step-pink",
  HTTPS: "step-green",
};

export default function ConnectionSimulator({ onNavigate }) {
  const [domain, setDomain] = useState("google.com");
  const [simulation, setSimulation] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSimulation(null);
    setLoading(true);

    try {
      setSimulation(await simulateConnection(domain.trim()));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-stack">
      <header className="page-heading">
        <div className="page-icon page-icon-blue"><Globe2 size={20} /></div>
        <div>
          <span className="panel-kicker">BEHIND EVERY NEW TAB</span>
          <h1>The connection lab</h1>
          <p>Take a friendly, step-by-step trip from your browser to a website.</p>
        </div>
        <span className="simulator-badge"><span /> SIMULATION MODE</span>
      </header>

      <div className="lab-layout">
        <div className="lab-main">
          <section className="panel domain-panel">
            <div className="section-heading">
              <div>
                <span className="panel-kicker">LET'S TRACE A JOURNEY</span>
                <h2>Where are we headed?</h2>
              </div>
              <span className="secure-pill"><ShieldCheck size={13} /> SAFE &amp; SIMULATED</span>
            </div>
            <p className="panel-intro">Pick a familiar domain. We'll imagine what happens next — without actually connecting to it.</p>
            <form className="domain-form" onSubmit={handleSubmit}>
              <label className="domain-input-wrap">
                <Globe2 size={16} aria-hidden="true" />
                <span className="sr-only">Website domain</span>
                <input
                  autoComplete="url"
                  onChange={(event) => setDomain(event.target.value)}
                  placeholder="Try google.com"
                  required
                  type="text"
                  value={domain}
                />
                <span className="domain-protocol">HTTPS</span>
              </label>
              <button className="button-primary trace-button" disabled={loading} type="submit">
                {loading ? <span className="spinner" /> : <Play size={14} fill="currentColor" />}
                {loading ? "Tracing..." : "Trace the journey"}
                {!loading && <ArrowRight size={14} />}
              </button>
            </form>
            <div className="example-domains">
              <span>OR TRY AN EXAMPLE:</span>
              {["google.com", "example.org", "wikipedia.org"].map((example) => (
                <button key={example} onClick={() => setDomain(example)} type="button">
                  {example}
                </button>
              ))}
            </div>
            {error && <div className="error-message" role="alert">{error}</div>}
          </section>

          <section className="panel journey-panel">
            <div className="section-heading">
              <div>
                <span className="panel-kicker">FROM YOUR SCREEN &amp; BACK AGAIN</span>
                <h2>Your browser's journey</h2>
              </div>
              {simulation && (
                <button
                  className="reset-button"
                  onClick={() => setSimulation(null)}
                  type="button"
                >
                  <RotateCcw size={14} /> Reset
                </button>
              )}
            </div>
            {!simulation ? (
              <div className="journey-empty">
                <div className="empty-journey-art" aria-hidden="true">
                  <span className="empty-device"><Smartphone size={21} /></span>
                  <span className="empty-line" />
                  <span className="empty-spark"><Sparkles size={15} /></span>
                  <span className="empty-line" />
                  <span className="empty-server"><Server size={20} /></span>
                </div>
                <strong>Your journey hasn't started yet</strong>
                <span>Enter a domain above to see the pieces come together.</span>
                <div className="journey-hint"><ArrowDown size={13} /> A little trip, told in 6 steps</div>
              </div>
            ) : (
              <>
                <p className="journey-subtitle">
                  A pretend trip to <strong>{simulation.domain}</strong> — one helpful rule at a time.
                </p>
                <div className="journey-track">
                  {simulation.steps.map((step, index) => {
                    const Icon = stepIcons[step.protocol] ?? Waypoints;
                    return (
                      <div
                        className="journey-step"
                        key={`${step.protocol}-${index}`}
                        style={{ animationDelay: `${index * 160}ms` }}
                      >
                        <div className={`journey-icon ${stepColors[step.protocol] ?? "step-blue"}`}>
                          <Icon size={16} />
                        </div>
                        <div className="journey-step-content">
                          <div className="journey-step-meta">
                            <span className="journey-step-title">
                              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                              {step.title}
                            </span>
                            <span className="journey-protocol">{step.protocol}</span>
                          </div>
                          <p>{step.description}</p>
                        </div>
                        {index < simulation.steps.length - 1 && (
                          <div className="journey-connector" aria-hidden="true"><ChevronRight size={12} /></div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="journey-finish">
                  <span className="finish-check"><Check size={13} /></span>
                  <span>The page appears. To you, it feels instant.</span>
                  <Sparkles size={14} />
                </div>
              </>
            )}
          </section>
        </div>

        <aside className="lab-aside">
          <article className="panel trip-summary">
            <div className="trip-icon"><Waypoints size={17} /></div>
            <span className="panel-kicker">THE QUICK VERSION</span>
            <h2>Six tiny steps.<br />One big internet.</h2>
            <p>Your browser is a clever storyteller — asking questions, checking credentials, and bringing the page home.</p>
            <div className="trip-stat">
              <span>DNS · TCP · TLS · HTTPS</span>
              <span className="trip-stat-count"><span /> FOUR LITTLE RULES</span>
            </div>
          </article>

          <article className="panel analogy-card">
            <div className="analogy-header">
              <div className="analogy-icon"><Sparkles size={15} /></div>
              <span className="panel-kicker">A HELPFUL ANALOGY</span>
            </div>
            <h3>Think of it like finding an address.</h3>
            <p>DNS is the internet's phonebook. You look up a name, get back an address, and use that to find the right building.</p>
            <button className="inline-link" onClick={() => onNavigate("protocols", "DNS")}>
              Explore DNS <ArrowRight size={13} />
            </button>
          </article>

          <div className="privacy-note">
            <ShieldCheck size={15} />
            <span><strong>Nothing leaves this demo.</strong><br />No DNS lookups, pings or external connections.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
