import {
  ArrowUpRight,
  BookOpen,
  CircleHelp,
  FlaskConical,
  Globe2,
  Layers3,
  LayoutDashboard,
  Network,
  Radio,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  { section: "LEARN" },
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "protocols", label: "Protocols", icon: Layers3 },
  { section: "PLAYGROUND" },
  { id: "connection", label: "Connection lab", icon: Globe2, tag: "LIVE" },
  { id: "packets", label: "Packet lab", icon: Network },
  { section: "RESOURCES" },
  { id: "learning", label: "Learning center", icon: BookOpen },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <a
        className="brand"
        href="#overview"
        onClick={() => onNavigate("overview")}
        aria-label="Internet Protocol Explorer home"
      >
        <span className="brand-mark">
          <Network size={20} strokeWidth={2.25} />
        </span>
        <span className="brand-copy">
          <strong>packet<span>pal</span></strong>
          <small>INTERNET, EXPLAINED</small>
        </span>
      </a>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map((item) =>
          item.section ? (
            <p className="nav-section" key={item.section}>
              {item.section}
            </p>
          ) : (
            <button
              aria-current={activePage === item.id ? "page" : undefined}
              className={`nav-link${activePage === item.id ? " active" : ""}`}
              key={item.id}
              onClick={() => onNavigate(item.id)}
            >
              <item.icon size={17} strokeWidth={1.8} />
              <span>{item.label}</span>
              {item.tag && <span className="nav-tag">{item.tag}</span>}
              {activePage === item.id && (
                <span className="nav-indicator" aria-hidden="true" />
              )}
            </button>
          ),
        )}
      </nav>

      <div className="sidebar-spacer" />

      <div className="sidebar-security">
        <ShieldCheck size={17} />
        <span>Safe to experiment</span>
        <span className="security-pulse" aria-label="Active" />
        <small>Simulations only. No real network traffic.</small>
      </div>

      <button className="help-link" onClick={() => onNavigate("learning")}>
        <CircleHelp size={17} />
        <span>How to use PacketPal</span>
        <ArrowUpRight size={14} className="help-arrow" />
      </button>

      <div className="sidebar-footer">
        <FlaskConical size={13} />
        Built for curious minds
      </div>
    </aside>
  );
}
