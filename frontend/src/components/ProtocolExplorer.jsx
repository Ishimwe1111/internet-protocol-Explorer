import { useMemo, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Layers3, Search } from "lucide-react";

const categories = ["All", "Core", "Network", "Transport", "Security", "Transfer"];

export default function ProtocolExplorer({ protocols, initialProtocol }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(initialProtocol ?? null);

  const filtered = useMemo(
    () =>
      protocols.filter((protocol) => {
        const matchesCategory =
          category === "All" || protocol.category === category;
        const searchText = `${protocol.name} ${protocol.full_name} ${protocol.description} ${protocol.example}`.toLowerCase();
        return matchesCategory && searchText.includes(query.toLowerCase().trim());
      }),
    [protocols, query, category],
  );

  return (
    <div className="page-stack">
      <header className="page-heading">
        <div className="page-icon page-icon-violet"><Layers3 size={20} /></div>
        <div>
          <span className="panel-kicker">THE INTERNET'S BUILDING BLOCKS</span>
          <h1>Protocol explorer</h1>
          <p>Nine helpful rules that let devices talk to each other. Meet the team.</p>
        </div>
      </header>

      <div className="protocol-controls">
        <div className="search-field">
          <Search size={16} />
          <input
            aria-label="Search protocols"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a protocol..."
            type="search"
            value={query}
          />
          <span className="search-shortcut">⌘ K</span>
        </div>
        <div className="category-filters" aria-label="Filter by category">
          {categories.map((option) => (
            <button
              aria-pressed={category === option}
              className={`category-chip${category === option ? " selected" : ""}`}
              key={option}
              onClick={() => setCategory(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="protocol-count">
        <span>{filtered.length} PROTOCOL{filtered.length === 1 ? "" : "S"}</span>
        <span className="protocol-count-line" />
        <span>CURIOUSLY EXPLAINED</span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Search size={22} />
          <strong>No protocols found</strong>
          <span>Try another search or choose a different category.</span>
        </div>
      ) : (
        <div className="protocol-list">
          {filtered.map((protocol, index) => {
            const isExpanded = expanded === protocol.name;
            return (
              <article
                className={`protocol-row${isExpanded ? " protocol-expanded" : ""}`}
                key={protocol.name}
                style={{ animationDelay: `${index * 45}ms` }}
              >
                <button
                  aria-expanded={isExpanded}
                  className="protocol-row-summary"
                  onClick={() => setExpanded(isExpanded ? null : protocol.name)}
                >
                  <span className={`protocol-dot dot-${protocol.name.toLowerCase()}`}>
                    {protocol.name.slice(0, 1)}
                  </span>
                  <span className="protocol-row-title">
                    <strong>{protocol.name}</strong>
                    <small>{protocol.full_name}</small>
                  </span>
                  <span className="protocol-layer">{protocol.layer}</span>
                  <span className={`protocol-category cat-${protocol.category.toLowerCase()}`}>
                    {protocol.category}
                  </span>
                  <ChevronDown
                    className={`protocol-chevron${isExpanded ? " rotated" : ""}`}
                    size={17}
                  />
                </button>
                {isExpanded && (
                  <div className="protocol-expanded-content">
                    <p className="protocol-description">{protocol.description}</p>
                    <div className="protocol-detail-grid">
                      <div className="protocol-detail-card">
                        <span className="detail-eyebrow">A LITTLE ANALOGY</span>
                        <p>{protocol.analogy}</p>
                      </div>
                      <div className="protocol-detail-card">
                        <span className="detail-eyebrow">IN EVERYDAY LIFE</span>
                        <p>{protocol.example}</p>
                      </div>
                      <div className="protocol-detail-card">
                        <span className="detail-eyebrow">WHY IT MATTERS</span>
                        <p>{protocol.use_case}</p>
                      </div>
                    </div>
                    <div className="protocol-row-footer">
                      <span><Check size={13} /> Beginner-friendly explanation</span>
                      <button
                        className="inline-link"
                        onClick={() =>
                          document.getElementById("protocol-learning-note")?.scrollIntoView({
                            behavior: "smooth",
                            block: "nearest",
                          })
                        }
                      >
                        Learn it <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
      <p className="learning-note" id="protocol-learning-note">
        <span>✦</span> The more layers work together, the more seamlessly the internet feels.
      </p>
    </div>
  );
}
