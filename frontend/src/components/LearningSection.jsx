import { useState } from "react";
import { ArrowRight, BookOpen, Check, ChevronDown, Sparkles } from "lucide-react";

const topics = [
  {
    title: "Sending a letter to a friend",
    concept: "Why protocols matter",
    color: "mint",
    question: "How do two computers know what to say?",
    answer: "They agree to follow the same rules. Like writing an address on an envelope, shared rules make it possible to send a message and get it to the right place.",
    takeaway: "A protocol is simply a shared set of rules for talking.",
  },
  {
    title: "Looking up a contact in your phone",
    concept: "DNS & IP addresses",
    color: "violet",
    question: "How does your browser find a website?",
    answer: "DNS looks up the human-friendly name you type and finds an IP address for the right server — much like finding a friend's number by searching their name in your contacts.",
    takeaway: "DNS remembers names; IP addresses help find the right device.",
  },
  {
    title: "Making sure every page arrives",
    concept: "TCP & UDP",
    color: "blue",
    question: "Do all online messages travel the same way?",
    answer: "Not quite. TCP checks that the pieces arrive in order, like tracking all the pages of a book. UDP is a speedier messenger that skips the check — handy for live calls and games.",
    takeaway: "TCP checks; UDP prioritizes speed.",
  },
  {
    title: "Sealing a private envelope",
    concept: "TLS & HTTPS",
    color: "rose",
    question: "How does your browser keep things private?",
    answer: "TLS gives browsers and websites a way to agree on a secret key. HTTPS uses that secure connection, so other people on the journey can't casually read the conversation.",
    takeaway: "Look for the lock: HTTPS uses TLS to help protect your connection.",
  },
  {
    title: "Getting your place on the network",
    concept: "DHCP",
    color: "amber",
    question: "How does your new laptop get an IP address?",
    answer: "DHCP helps automatically assign devices the network details they need — like being given a temporary room number when you check in to a hotel.",
    takeaway: "DHCP helps devices get network addresses without manual setup.",
  },
  {
    title: "Requesting a page from a library",
    concept: "HTTP & FTP",
    color: "mint",
    question: "How does a page or a file travel to you?",
    answer: "HTTP describes how browsers ask for a page and how websites respond. FTP is an older protocol made specifically to transfer files between computers.",
    takeaway: "Different protocols have different jobs; one rule set can't do it all.",
  },
];

export default function LearningSection({ onNavigate }) {
  const [expanded, setExpanded] = useState(0);

  return (
    <div className="page-stack">
      <header className="page-heading">
        <div className="page-icon page-icon-amber"><BookOpen size={20} /></div>
        <div>
          <span className="panel-kicker">SMALL STORIES. BIG LIGHTBULB MOMENTS.</span>
          <h1>The learning center</h1>
          <p>Real-world comparisons, plain language, and ideas to take with you.</p>
        </div>
      </header>

      <section className="panel learning-intro">
        <div className="learning-intro-icon"><Sparkles size={18} /></div>
        <div>
          <span className="panel-kicker">START WITH SOMETHING FAMILIAR</span>
          <h2>The internet's a lot like a very good postal service.</h2>
          <p>You write a message, the rules help deliver it, and the reply finds its way back. Here are a few everyday ways to picture it.</p>
        </div>
      </section>

      <section className="lesson-list" aria-label="Learning topics">
        {topics.map((topic, index) => {
          const isExpanded = expanded === index;
          return (
            <article
              className={`panel lesson-card${isExpanded ? " lesson-open" : ""}`}
              key={topic.concept}
              style={{ "--lesson-index": index }}
            >
              <button
                aria-expanded={isExpanded}
                className="lesson-heading"
                onClick={() => setExpanded(isExpanded ? null : index)}
              >
                <span className={`lesson-number lesson-${topic.color}`}>{String(index + 1).padStart(2, "0")}</span>
                <span className="lesson-titles">
                  <small>{topic.concept}</small>
                  <strong>{topic.title}</strong>
                </span>
                <span className={`lesson-topic lesson-${topic.color}`}>{topic.concept}</span>
                <ChevronDown className={`lesson-chevron${isExpanded ? " rotated" : ""}`} size={17} />
              </button>
              {isExpanded && (
                <div className="lesson-content">
                  <p className="lesson-question">{topic.question}</p>
                  <p className="lesson-answer">{topic.answer}</p>
                  <div className="lesson-takeaway"><Check size={15} /><span><strong>Remember:</strong> {topic.takeaway}</span></div>
                </div>
              )}
            </article>
          );
        })}
      </section>

      <div className="learning-next">
        <span className="next-icon"><Sparkles size={15} /></span>
        <span><strong>Ready to make it click?</strong><small>Try the interactive connection lab and see each protocol in action.</small></span>
        <button className="button-secondary" onClick={() => onNavigate("connection")}>
          Explore it <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
