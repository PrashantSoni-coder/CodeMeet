import {
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  FileText,
  Mic,
  Play,
  Sparkles,
  Trash2,
} from "lucide-react";

const features = [
  { icon: BrainCircuit, number: "01", title: "Role-focused practice", text: "Practice technical and HR questions tailored to the role you want." },
  { icon: Mic, number: "02", title: "Speak or type", text: "Use text answers or voice transcription when your browser supports it." },
  { icon: FileText, number: "03", title: "Resume-aware feedback", text: "Use resume insights and project details to make practice personal." },
];

export default function AIInterviewLanding({
  onBack,
  onStart,
  history = [],
  loadingHistory = false,
  historyError = "",
  onOpenInterview,
  onDeleteInterview,
}) {
  return (
    <main className="cm-ai-page cm-ai-landing">
      <div className="cm-ai-shell">
        <header className="cm-ai-topbar">
          <button className="cm-ai-back" onClick={onBack}>
            <ArrowLeft size={16} /> Back to CodeMeet
          </button>
          <a className="cm-ai-brand" href="/" aria-label="CodeMeet home">
            <span className="cm-ai-brand-mark">&lt;/&gt;</span>
            <span>CodeMeet</span>
          </a>
          <span className="cm-ai-topbar-label">AI INTERVIEW STUDIO</span>
        </header>

        <section className="cm-ai-hero">
          <div className="cm-ai-hero-copy">
            <span className="cm-ai-eyebrow"><i /> YOUR PERSONAL INTERVIEW COACH</span>
            <h1>Practice smarter.<br /><em>Perform better.</em></h1>
            <p>Prepare with personalized questions, one-at-a-time practice and actionable AI feedback. Build confidence with every session.</p>
            <div className="cm-ai-hero-actions">
              <button className="cm-ai-primary" onClick={onStart}>
                Start an interview <ArrowUpRight size={17} />
              </button>
              <span>Tailored practice. Useful feedback. Real progress.</span>
            </div>
          </div>
          <div className="cm-ai-hero-art" aria-label="Interview preparation overview">
            <div className="cm-ai-art-card">
              <div className="cm-ai-art-top"><span><i /><i /><i /></span><b>YOUR NEXT OPPORTUNITY</b><span className="cm-ai-live"><i /> READY</span></div>
              <div className="cm-ai-art-body">
                <span className="cm-ai-art-kicker">MOCK INTERVIEW / 001</span>
                <strong>Make your<br />next answer<br /><em>your best one.</em></strong>
                <div className="cm-ai-art-progress"><span /></div>
                <div className="cm-ai-art-meta"><span>PREPARATION</span><b>IN PROGRESS</b></div>
              </div>
            </div>
            <div className="cm-ai-note"><Sparkles size={15} /> Feedback that moves you forward</div>
          </div>
        </section>

        <section className="cm-ai-feature-section">
          <div className="cm-ai-section-heading">
            <span className="cm-ai-section-kicker">A BETTER WAY TO PREPARE</span>
            <h2>Every practice session has a purpose.</h2>
          </div>
          <div className="cm-ai-feature-grid">
            {features.map(({ icon: Icon, number, title, text }) => (
              <article className="cm-ai-feature-card" key={title}>
                <div className="cm-ai-feature-top"><span>{number}</span><Icon size={21} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cm-ai-history">
          <div className="cm-ai-history-heading">
            <div>
              <span className="cm-ai-section-kicker">YOUR PROGRESS</span>
              <h2>Your interview history</h2>
              <p>Review reports or continue an interview in progress.</p>
            </div>
            {loadingHistory && <span className="cm-ai-loading" role="status">Loading history…</span>}
          </div>

          {historyError && <p className="cm-ai-alert" role="alert">{historyError}</p>}
          {loadingHistory && (
            <div className="cm-ai-history-list" aria-label="Loading interview history">
              {[0, 1, 2].map((item) => <div className="cm-ai-skeleton" key={item} />)}
            </div>
          )}
          {!loadingHistory && !historyError && history.length === 0 && (
            <div className="cm-ai-empty">
              <div className="cm-ai-empty-icon"><FileText size={22} /></div>
              <strong>Your next step starts here.</strong>
              <p>No interviews yet. Start a practice session and your reports will appear here.</p>
              <button className="cm-ai-text-button" onClick={onStart}>Start your first interview <ArrowUpRight size={15} /></button>
            </div>
          )}
          {!loadingHistory && history.length > 0 && (
            <div className="cm-ai-history-list">
              {history.map((item) => (
                <article className="cm-ai-history-card" key={item._id}>
                  <div className="cm-ai-history-icon"><FileText size={19} /></div>
                  <div className="cm-ai-history-details">
                    <strong>{item.targetRole}</strong>
                    <p>{item.interviewType} · {item.questionCount} questions · {new Date(item.createdAt).toLocaleDateString()}</p>
                    <span className={item.status === "evaluated" ? "cm-ai-status is-complete" : "cm-ai-status"}>
                      {item.status?.replace("_", " ")}
                    </span>
                  </div>
                  {typeof item.overallScore === "number" && <div className="cm-ai-score"><strong>{item.overallScore}</strong><span>/100</span></div>}
                  <div className="cm-ai-history-actions">
                    <button className="cm-ai-secondary" onClick={() => onOpenInterview(item._id)}>
                      <Play size={14} /> {item.status === "evaluated" ? "View report" : "Continue"}
                    </button>
                    <button className="cm-ai-delete" aria-label={`Delete ${item.targetRole} interview`} onClick={() => onDeleteInterview(item._id)}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="cm-ai-footer">
          <span>CodeMeet<span className="cm-ai-footer-dot">.</span></span>
          <span>Practice with purpose. Grow with confidence.</span>
          <button onClick={onBack}>Back to workspace <ArrowUpRight size={14} /></button>
        </footer>
      </div>
    </main>
  );
}
