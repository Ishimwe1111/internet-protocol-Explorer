import { useState } from "react";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Check,
  ChevronDown,
  CircleStop,
  Network,
  PackageCheck,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { simulatePackets } from "../api/client.js";

export default function PacketSimulator() {
  const [message, setMessage] = useState(
    "Hello internet! This message is taking a tiny trip across the web.",
  );
  const [packetSize, setPacketSize] = useState(10);
  const [simulation, setSimulation] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSimulation(null);
    setError("");
    setLoading(true);

    try {
      setSimulation(await simulatePackets(message, packetSize));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setSimulation(null);
    setError("");
  }

  return (
    <div className="page-stack">
      <header className="page-heading">
        <div className="page-icon page-icon-mint"><Network size={20} /></div>
        <div>
          <span className="panel-kicker">SMALL MESSAGES, BIG JOURNEYS</span>
          <h1>The packet lab</h1>
          <p>Split a message into packets and watch them find their way home.</p>
        </div>
        <span className="simulator-badge"><span /> SIMULATION MODE</span>
      </header>

      <section className="panel packet-input-panel">
        <div className="section-heading">
          <div>
            <span className="panel-kicker">YOUR MESSAGE IS READY TO TRAVEL</span>
            <h2>What would you like to send?</h2>
          </div>
          <span className="secure-pill"><ShieldCheck size={13} /> SAFE &amp; SIMULATED</span>
        </div>
        <form className="packet-form" onSubmit={handleSubmit}>
          <label className="message-field">
            <span className="sr-only">Message to send</span>
            <textarea
              maxLength={280}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="A little note to send..."
              required
              rows={3}
              value={message}
            />
            <span className="character-count">{message.length}/280</span>
          </label>
          <div className="packet-form-bottom">
            <label className="packet-size">
              <span>CHUNK SIZE</span>
              <select
                aria-label="Packet chunk size"
                onChange={(event) => setPacketSize(Number(event.target.value))}
                value={packetSize}
              >
                <option value={6}>Tiny bits</option>
                <option value={10}>Just right</option>
                <option value={18}>Bigger bits</option>
                <option value={30}>Large chunks</option>
              </select>
              <ChevronDown className="select-chevron" size={13} />
            </label>
            <button className="button-primary trace-button" disabled={loading} type="submit">
              {loading ? <span className="spinner" /> : <Send size={14} />}
              {loading ? "Sending..." : "Send message"}
              {!loading && <ArrowRight size={14} />}
            </button>
          </div>
        </form>
        {error && <div className="error-message" role="alert">{error}</div>}
      </section>

      <section className="panel packet-journey-panel">
        <div className="section-heading">
          <div>
            <span className="panel-kicker">FOLLOW ALONG, PACKET BY PACKET</span>
            <h2>From your device &amp; back</h2>
          </div>
          {simulation && (
            <button className="reset-button" onClick={reset} type="button">
              <RotateCcw size={14} /> Try another
            </button>
          )}
        </div>
        {!simulation ? (
          <div className="packet-empty">
            <div className="packet-path-preview">
              <span><Smartphone size={20} /></span>
              <span className="preview-track"><i /><i /><i /></span>
              <span><Network size={20} /></span>
              <span className="preview-track reverse"><i /><i /><i /></span>
              <span><PackageCheck size={20} /></span>
            </div>
            <strong>Ready when you are</strong>
            <span>Write a message and we'll turn it into traveling packets.</span>
          </div>
        ) : (
          <>
            <div className="packet-flow">
              <div className="packet-endpoint">
                <span className="endpoint-icon"><Smartphone size={18} /></span>
                <strong>Your device</strong>
                <small>client · sender</small>
              </div>
              <div className="packet-lane">
                <span className="lane-label">PACKETS GOING OUT <ArrowRight size={12} /></span>
                <div className="lane-packets">
                  {simulation.packets.map((packet, index) => (
                    <div
                      className="travel-packet"
                      key={packet.sequence}
                      style={{
                        animationDelay: `${index * 180}ms`,
                        "--packet-distance": `${45 + (index % 3) * 9}px`,
                      }}
                    >
                      <span>{String(packet.sequence).padStart(2, "0")}</span>
                    </div>
                  ))}
                </div>
                <span className="lane-line" />
                <span className="lane-label lane-return"><ArrowLeftRight size={12} /> SERVER SENDS RECEIPT</span>
              </div>
              <div className="packet-endpoint">
                <span className="endpoint-icon server-endpoint"><Network size={18} /></span>
                <strong>Server</strong>
                <small>server · receiver</small>
              </div>
            </div>

            <div className="packet-summary">
              <div className="summary-icon"><Sparkles size={15} /></div>
              <span>
                Your message became <strong>{simulation.packets.length} little packet{simulation.packets.length === 1 ? "" : "s"}</strong>.
                The receiver checks them, puts them back in order, and sends a tiny confirmation.
              </span>
            </div>

            <div className="packet-table-wrap">
              <div className="packet-table-heading">
                <span>LET'S PEEK INSIDE THE PACKETS</span>
                <span><CircleStop size={11} /> {simulation.packets.length} OF {simulation.packets.length} ARRIVED</span>
              </div>
              <div className="packet-table">
                {simulation.packets.map((packet) => (
                  <div className="packet-row" key={packet.sequence}>
                    <span className="packet-sequence">{String(packet.sequence).padStart(2, "0")}</span>
                    <span className="packet-payload"><span className="payload-label">PAYLOAD</span>“{packet.payload}”</span>
                    <span className="packet-received"><Check size={12} /> received</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reassembly-note">
              <span className="reassembly-icon"><PackageCheck size={16} /></span>
              <span><strong>All back together.</strong> The original message arrived in order, just as intended.</span>
              <span className="reassembly-protocol">TCP</span>
            </div>
          </>
        )}
        <div className="packet-callout">
          <span className="packet-callout-icon"><Sparkles size={14} /></span>
          <p><strong>A fun fact:</strong> packets can take different routes to reach the same destination. Their sequence numbers help put everything back together.</p>
          <ArrowDown size={14} />
        </div>
      </section>
      <div className="privacy-note packet-privacy">
        <ShieldCheck size={15} />
        <span><strong>Your message stays in this demo.</strong><br />Packets are simulated in your learning server — nothing is transmitted to the internet.</span>
      </div>
    </div>
  );
}
