import { useEffect, useState } from "react";
import {
  ChevronDown,
  Command,
  Search,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { getProtocols } from "./api/client.js";
import ConnectionSimulator from "./components/ConnectionSimulator.jsx";
import Dashboard from "./components/Dashboard.jsx";
import LearningSection from "./components/LearningSection.jsx";
import PacketSimulator from "./components/PacketSimulator.jsx";
import ProtocolExplorer from "./components/ProtocolExplorer.jsx";
import Sidebar from "./components/Sidebar.jsx";

const pageTitles = {
  overview: "A little internet adventure",
  protocols: "Meet the building blocks",
  connection: "The connection lab",
  packets: "The packet lab",
  learning: "Small stories, big ideas",
};

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const [protocols, setProtocols] = useState([]);
  const [apiError, setApiError] = useState("");
  const [selectedProtocol, setSelectedProtocol] = useState(null);

  useEffect(() => {
    let active = true;

    getProtocols()
      .then((data) => {
        if (active) setProtocols(data);
      })
      .catch((error) => {
        if (active) setApiError(error.message);
      });

    return () => {
      active = false;
    };
  }, []);

  function navigate(page, protocol = null) {
    setSelectedProtocol(protocol);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={navigate} />
      <main className="workspace">
        <header className="topbar">
          <div className="breadcrumbs">
            <span className="breadcrumb-muted">LEARN</span>
            <span className="breadcrumb-slash">/</span>
            <span>{pageTitles[activePage]}</span>
            <ChevronDown size={13} className="breadcrumb-chevron" />
          </div>
          <div className="topbar-actions">
            <button
              aria-label="Browse and search protocols"
              className="topbar-search"
              onClick={() => navigate("protocols")}
              type="button"
            >
              <Search size={14} />
              <span>Find a protocol</span>
              <span className="topbar-shortcut"><Command size={10} /> K</span>
            </button>
            <span className="topbar-divider" />
            <span className="topbar-shield" aria-label="Educational simulation">
              <ShieldCheck size={16} />
            </span>
            <button className="avatar-button" aria-label="About PacketPal" onClick={() => navigate("learning")}>P</button>
          </div>
        </header>

        <div className="mobile-page-title">
          <span>{pageTitles[activePage]}</span>
          <button aria-label="Page options"><Settings2 size={16} /></button>
        </div>

        {apiError && (
          <div className="api-alert" role="alert">
            <ShieldCheck size={15} />
            <span>{apiError} Start the backend with the instructions in the project README.</span>
          </div>
        )}
        {protocols.length === 0 && !apiError ? (
          <div className="page-loading" aria-live="polite">Getting your learning space ready...</div>
        ) : (
          <div className="page-content" key={activePage}>
            {activePage === "overview" && (
              <Dashboard protocols={protocols} onNavigate={navigate} />
            )}
            {activePage === "protocols" && (
              <ProtocolExplorer
                initialProtocol={selectedProtocol}
                protocols={protocols}
              />
            )}
            {activePage === "connection" && (
              <ConnectionSimulator onNavigate={navigate} />
            )}
            {activePage === "packets" && <PacketSimulator />}
            {activePage === "learning" && (
              <LearningSection onNavigate={navigate} />
            )}
          </div>
        )}
        <footer className="workspace-footer">
          <span>Made for curious minds, everywhere.</span>
          <span>Everything here is a learning simulation — <ShieldCheck size={12} /> nothing connects to the real internet.</span>
        </footer>
      </main>
    </div>
  );
}
