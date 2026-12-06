import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock3,
  Globe2,
  Layers3,
  LockKeyhole,
  Network,
  Play,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const protocolHighlights = [
  { name: "HTTP", label: "Web requests", color: "blue", icon: Globe2 },
  { name: "DNS", label: "Domain names", color: "violet", icon: Radio },
  { name: "TCP", label: "Reliable delivery", color: "mint", icon: Network },
  { name: "TLS", label: "Encryption", color: "amber", icon: LockKeyhole },
];

export default function Dashboard({ protocols, onNavigate }) {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={13} />
            YOUR FRIENDLY GUIDE TO THE INTERNET
          </div>
          <h1>
            Every click tells
            <br />
            a <span>story.</span>
          </h1>
          <p>
            Discover what happens behind the scenes when you open a website.
            No jargon, just little lightbulb moments.
          </p>
          <button
            className="button-primary hero-button"
            onClick={() => onNavigate("connection")}
          >
            <Play size={15} fill="currentColor" />
            Start exploring
            <ArrowRight size={15} />
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit-dot dot-one" />
          <div className="orbit-dot dot-two" />
          <div className="orbit-dot dot-three" />
          <div className="hero-node node-client">
            <span className="node-glyph client-glyph">▣</span>
            <span>your device</span>
          </div>
          <div className="hero-center-node">
            <Network size={27} strokeWidth={1.6} />
          </div>
          <div className="hero-node node-internet">
            <span className="node-glyph internet-glyph">⌘</span>
            <span>the internet</span>
          </div>
          <div className="hero-node node-server">
            <Server size={15} className="server-glyph" />
            <span>a server</span>
          </div>
          <span className="art-label label-https">HTTPS <span>· secure</span></span>
          <span className="art-label label-dns">DNS · finds it</span>
          <span className="art-label label-tcp">TCP · delivers</span>
          <span className="art-caption">a tiny trip across the web</span>
        </div>
        <div className="hero-footer">
          <div className="hero-footnote">
            <span className="footnote-icon"><ShieldCheck size={14} /></span>
            <span>Every demo is simulated — nothing connects to the real internet.</span>
          </div>
          <span className="hero-version">A BETTER WAY TO LEARN NETWORKING <ArrowUpRight size={12} /></span>
        </div>
      </section>

      <section className="stat-grid" aria-label="Learning dashboard">
        <article className="stat-card">
          <div className="stat-icon stat-violet"><Layers3 size={18} /></div>
          <span className="stat-label">PROTOCOLS TO EXPLORE</span>
          <div className="stat-value">{protocols.length || 9}<span> building blocks</span></div>
          <div className="stat-foot"><span className="tiny-dots">● ● ●</span> Each one has a job</div>
        </article>
        <article className="stat-card">
          <div className="stat-icon stat-blue"><Zap size={18} /></div>
          <span className="stat-label">HANDS-ON PLAYGROUNDS</span>
          <div className="stat-value">02<span> interactive labs</span></div>
          <div className="stat-foot"><span className="tiny-dots">● ● ●</span> Learn by doing</div>
        </article>
        <article className="stat-card stat-card-progress">
          <div className="stat-icon stat-mint"><BookOpen size={18} /></div>
          <span className="stat-label">YOUR LEARNING PATH</span>
          <div className="stat-value">Start <span>with the basics</span></div>
          <button className="inline-link" onClick={() => onNavigate("learning")}>
            Open learning center <ArrowRight size={13} />
          </button>
        </article>
      </section>

      <section className="dashboard-lower">
        <article className="panel protocol-panel">
          <div className="section-heading">
            <div>
              <span className="panel-kicker">THE BUILDING BLOCKS</span>
              <h2>Meet the protocols</h2>
            </div>
            <button className="text-button" onClick={() => onNavigate("protocols")}>
              All protocols <ChevronRight size={14} />
            </button>
          </div>
          <div className="highlight-grid">
            {protocolHighlights.map(({ name, label, color, icon: Icon }) => (
              <button
                className="highlight-card"
                key={name}
                onClick={() => onNavigate("protocols", name)}
              >
                <span className={`highlight-icon ${color}`}><Icon size={17} /></span>
                <strong>{name}</strong>
                <small>{label}</small>
                <ArrowUpRight size={13} className="highlight-arrow" />
              </button>
            ))}
          </div>
        </article>

        <article className="panel quickstart-panel">
          <div className="quickstart-top">
            <span className="quickstart-icon"><Sparkles size={16} /></span>
            <span className="panel-kicker">A LITTLE STARTER GUIDE</span>
          </div>
          <h2>So, how does a website load?</h2>
          <p>It starts with a name, takes a few careful steps, and ends with a page on your screen.</p>
          <div className="quickstart-meta">
            <span><Clock3 size={13} /> 2-minute exploration</span>
            <span><Layers3 size={13} /> Beginner-friendly</span>
          </div>
          <button className="button-secondary" onClick={() => onNavigate("connection")}>
            Take the tour <ArrowRight size={14} />
          </button>
        </article>
      </section>

      <section className="tip-banner">
        <div className="tip-icon"><Radio size={16} /></div>
        <span className="tip-label">DID YOU KNOW?</span>
        <p>Sending a message online is a bit like sending a book in many small envelopes. Each packet finds its way — and the pieces join back up on arrival.</p>
        <button onClick={() => onNavigate("packets")} aria-label="Explore the packet lab">
          <ArrowRight size={15} />
        </button>
      </section>
    </div>
  );
}
