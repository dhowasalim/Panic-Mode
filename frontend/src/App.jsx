import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

// ------------------------------------------------------------------ helpers
const spring = { type: "spring", stiffness: 320, damping: 30, mass: 0.8 };
const I_DONT_KNOW = "i don't know";

function load(key, fallback) {
  try { const v = localStorage.getItem("panic:" + key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem("panic:" + key, JSON.stringify(value)); } catch { /* private mode: fine */ }
}

async function askAgent(question, history = []) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, history }),
  });
  let data;
  try { data = await res.json(); } catch { throw new Error(`The server answered ${res.status} without data. Is chat_server.py running?`); }
  if (!res.ok) throw new Error(friendlyError(data.error || res.statusText));
  return data;
}

function friendlyError(msg) {
  if (/api.?key|No \w+_API_KEY/i.test(msg)) return "No API key found. Add your key to the .env file and restart the server.";
  if (/rate|429/i.test(msg)) return "The AI service is busy (too many requests). Wait a few seconds and try again.";
  if (/NotImplementedError/.test(msg)) return "Part of the agent is not finished yet: " + msg;
  if (/Failed to fetch|NetworkError/i.test(msg)) return "Can't reach the server. Is chat_server.py running?";
  return msg;
}

function timeLeft(examAt) {
  if (!examAt) return null;
  const ms = new Date(examAt) - new Date();
  if (Number.isNaN(ms)) return null;
  const totalMin = Math.max(0, Math.round(ms / 60000));
  return { ms, totalMin, d: Math.floor(totalMin / 1440), h: Math.floor((totalMin % 1440) / 60), m: totalMin % 60 };
}
function fmtLeft(t) {
  if (!t) return "—";
  if (t.ms <= 0) return "Exam time!";
  if (t.d > 0) return `${t.d}d ${t.h}h`;
  return `${t.h}h ${t.m}m`;
}
function fmtDate(examAt) {
  try { return new Date(examAt).toLocaleString(undefined, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); }
  catch { return examAt; }
}
const isIDK = (text) => (text || "").toLowerCase().includes(I_DONT_KNOW);

// ------------------------------------------------------------------ requests to the agent
function panicQuestion({ examAt, studyHours, covered, weak, done = [], left = [], topicsOf = () => [] }) {
  const t = timeLeft(examAt);
  const lines = [
    "PANIC MODE request.",
    `Now: ${new Date().toString().slice(0, 21)}. My exam is at ${fmtDate(examAt)} (exam_datetime for get_time_remaining: "${(examAt || "").replace("T", " ").slice(0, 16)}"), which is ${t ? `${t.d * 24 + t.h} hours ${t.m} minutes` : "soon"} from now.`,
    `I can realistically study ${studyHours} hours before it.`,
    `The exam covers: ${covered.length ? covered.map((c) => { const t = topicsOf(c).slice(0, 8); return t.length ? `${c} (key topics: ${t.join("; ")})` : c; }).join(", ") : "all my lectures"}.`,
    `Topics I don't understand yet: ${weak.length ? weak.join(", ") : "none given"}.`,
  ];
  if (done.length || left.length) {
    lines.push(`Progress update: I already finished: ${done.join("; ") || "nothing yet"}. Still left: ${left.join("; ") || "nothing"}.`,
      "Re-plan ONLY what is left into the hours I have now.");
  }
  lines.push(
    "",
    weak.length
      ? "Call search_docs SEPARATELY for each weak topic (one search per topic, the topic name as the query), never one search for all of them together."
      : "Call search_docs SEPARATELY for up to 3 of the key topics above (one search per topic, the topic name as the query).",
    `Then build a rescue study plan from what you found that fits in ${studyHours} hours.`,
    "Put first what must be understood first and the concepts other topics depend on, give my weak topics more time, and end with practice.",
    "Format the answer exactly like this:",
    "One short sentence that sums up the plan.",
    "### 0:00-0:45 | Topic name",
    "- **Understand:** <the key idea, in one sentence> [lecture-file.pdf#3]",
    "- **Practise:** <one concrete exercise>",
    "(one ### section per study block, times counted from now; replace [lecture-file.pdf#3] with the real source id from search_docs)",
    "Use only my lectures. If a topic is not in my lectures, say so in its block instead of guessing.",
  );
  return lines.join("\n");
}

function quizQuestion(topic, n, subtopics = []) {
  const about = subtopics.length
    ? `covering these topics from my lecture "${topic}": ${subtopics.join("; ")}. Call search_docs once for EACH of these topics (the topic text as the query) before writing`
    : `about ${topic || "the main concepts of my lectures"}, using only my lecture content (search first)`;
  return [
    `Generate ${n} multiple-choice questions ${about}.`,
    "Format each question exactly like this:",
    "Q1. question text",
    "A) option",
    "B) option",
    "C) option",
    "D) option",
    "Answer: B [source id]",
    `If my lectures do not cover this topic, reply exactly: I don't know based on the documents.`,
  ].join("\n");
}

// ------------------------------------------------------------------ citations + light markdown
// The agent cites chunk ids like [lecture3.pdf#4]. We swap each for a small numbered chip.
function useCiter(sources) {
  return useMemo(() => {
    const index = new Map((sources || []).map((s, i) => [s.id, i + 1]));
    return (text) => {
      const parts = [];
      const re = /\[([^\[\]]*?#\d+[^\[\]]*)\]|\*\*(.+?)\*\*/g;
      let last = 0, m, k = 0;
      while ((m = re.exec(text))) {
        if (m.index > last) parts.push(text.slice(last, m.index));
        if (m[1]) {
          for (const id of m[1].split(/[,;]/).map((x) => x.trim())) {
            const n = index.get(id);
            if (n) parts.push(<sup key={k++} className="cite" title={id}>{n}</sup>);
          }
        } else {
          parts.push(<strong key={k++}>{m[2]}</strong>);
        }
        last = re.lastIndex;
      }
      if (last < text.length) parts.push(text.slice(last));
      return parts;
    };
  }, [sources]);
}

function RichText({ text, sources }) {
  const cite = useCiter(sources);
  const blocks = [];
  let list = null;
  (text || "").split("\n").forEach((raw, i) => {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
    if (bullet) {
      if (!list) { list = []; blocks.push({ list }); }
      list.push(bullet[1]);
      return;
    }
    list = null;
    if (!line.trim()) return;
    const h = line.match(/^#{1,4}\s+(.*)/);
    blocks.push(h ? { h: h[1] } : { p: line });
  });
  return (
    <div className="rich" dir="auto">
      {blocks.map((b, i) =>
        b.list ? <ul key={i}>{b.list.map((li, j) => <li key={j}>{cite(li)}</li>)}</ul>
          : b.h ? <h4 key={i}>{cite(b.h)}</h4>
            : <p key={i}>{cite(b.p)}</p>)}
    </div>
  );
}

function Sources({ sources, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  if (!sources?.length) return null;
  return (
    <div className="sources">
      <button className="link-btn" onClick={() => setOpen((o) => !o)}>
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={spring} className="chev">›</motion.span>
        {sources.length} source{sources.length > 1 ? "s" : ""} from your lectures
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ol className="source-list" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
            {sources.map((s, i) => (
              <li key={s.id}>
                <div className="src-head"><span className="src-n">{i + 1}</span><b>{s.title || s.source}</b><code>{s.id.split("#")[1] ? `part ${s.id.split("#")[1]}` : ""}</code></div>
                <p dir="auto">{s.text}</p>
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </div>
  );
}

// ------------------------------------------------------------------ icons
const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const icons = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></>,
  siren: <><path d="M7 18v-6a5 5 0 0 1 10 0v6" /><path d="M5 21h14" /><path d="M12 3V1.5M4.2 6.2 3 5M19.8 6.2 21 5" /></>,
  chat: <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /></>,
  quiz: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.3" /><path d="M12 17h.01" /></>,
  book: <><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z" /><path d="M8 7h7" /></>,
  upload: <><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M5 20h14" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  bolt: <><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></>,
  x: <><path d="M18 6 6 18M6 6l12 12" /></>,
  check: <><path d="m5 12 5 5 9-10" /></>,
  refresh: <><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></>,
};

// ------------------------------------------------------------------ app
const NAV = [
  { id: "home", label: "Dashboard", icon: "home" },
  { id: "panic", label: "Panic Mode", icon: "siren" },
  { id: "ask", label: "Ask the Tutor", icon: "chat" },
  { id: "quiz", label: "Quiz Me", icon: "quiz" },
];

export default function App() {
  const [view, setView] = useState("home");
  const [lectures, setLectures] = useState({ lectures: [], folder: "", custom: false });
  const [health, setHealth] = useState(null);
  const [exam, setExam] = useState(() => load("exam", { examAt: "", studyHours: 4, covered: [], weak: [] }));
  const [plan, setPlan] = useState(() => load("plan", null));
  const [, tick] = useState(0);

  useEffect(() => save("exam", exam), [exam]);
  useEffect(() => save("plan", plan), [plan]);
  useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 30000); return () => clearInterval(id); }, []);

  async function refresh() {
    try { setLectures(await (await fetch("/api/lectures")).json()); } catch { /* server down: health shows it */ }
    try { setHealth(await (await fetch("/api/health")).json()); } catch { setHealth({ ok: false, error: "Can't reach the server. Is chat_server.py running?" }); }
  }
  useEffect(() => { refresh(); }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="shell">
        <aside className="sidebar">
          <div className="logo">
            <span className="logo-mark"><Icon d={icons.siren} size={20} /></span>
            <span><b>Panic Mode</b><small>AI Exam Rescue</small></span>
          </div>
          <nav>
            {NAV.map((n) => (
              <button key={n.id} className={`nav-item ${view === n.id ? "active" : ""} ${n.id === "panic" ? "nav-panic" : ""}`}
                onClick={() => setView(n.id)} aria-label={n.label} aria-current={view === n.id ? "page" : undefined}>
                <Icon d={icons[n.icon]} /> <span>{n.label}</span>
                {view === n.id && <motion.span layoutId="nav-pill" className="nav-pill" transition={spring} />}
              </button>
            ))}
          </nav>
          <div className="side-foot">
            <StatusDot health={health} />
          </div>
        </aside>

        <main className="content">
          <AnimatePresence mode="wait">
            <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }} className="view">
              {view === "home" && <Dashboard {...{ lectures, health, exam, plan, setView, refresh }} />}
              {view === "panic" && <PanicView {...{ lectures, exam, setExam, plan, setPlan, setView }} />}
              {view === "ask" && <AskView lectures={lectures} />}
              {view === "quiz" && <QuizView lectures={lectures} exam={exam} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}

function StatusDot({ health }) {
  const ok = health?.ok;
  return (
    <div className="status" title={health?.error || ""}>
      <span className={`dot ${health == null ? "" : ok ? "ok" : "bad"}`} />
      {health == null ? "Connecting…" : ok ? `Agent ready · ${health.provider}` : "Agent offline"}
    </div>
  );
}

// ------------------------------------------------------------------ dashboard
function Dashboard({ lectures, health, exam, plan, setView, refresh }) {
  const t = timeLeft(exam.examAt);
  const done = plan?.done?.length || 0;
  const total = plan ? parsePlan(plan.answer).blocks.length : 0;
  const chunks = lectures.lectures.reduce((a, l) => a + l.chunks, 0);
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
      <header className="page-head">
        <div>
          <h1>{greet} 👋</h1>
          <p className="muted">Exam close and no idea where to start? That's what this is for.</p>
        </div>
      </header>

      {health && !health.ok && <div className="banner error">{friendlyError(health.error || "The agent is offline.")}</div>}

      <motion.button className="panic-hero" onClick={() => setView("panic")} whileHover={{ y: -2 }} whileTap={{ scale: 0.99 }}>
        <span className="pulse"><Icon d={icons.siren} size={30} /></span>
        <span className="panic-text">
          <b>Panic Mode</b>
          <span>Save me, my exam is tomorrow! Get a rescue plan built from your own lectures.</span>
        </span>
        <span className="panic-go">Start →</span>
      </motion.button>

      <section className="stats">
        <Stat icon="clock" label="Exam in" value={fmtLeft(t)} sub={exam.examAt ? fmtDate(exam.examAt) : "Set it in Panic Mode"} tone={t && t.totalMin < 24 * 60 ? "red" : ""} />
        <Stat icon="check" label="Study progress" value={total ? `${done}/${total}` : "—"} sub={total ? "blocks done" : "No plan yet"}
          bar={total ? done / total : null} />
        <Stat icon="book" label="Lectures" value={lectures.lectures.length} sub={lectures.custom ? "uploaded" : "sample documents"} />
        <Stat icon="layers" label="Searchable parts" value={chunks || "—"} sub="chunks indexed" />
      </section>

      <section className="grid-2">
        <Lectures lectures={lectures} refresh={refresh} />
        <div className="card">
          <div className="card-head"><h3>Quick actions</h3></div>
          <div className="actions">
            <button className="action" onClick={() => setView("panic")}><Icon d={icons.siren} /><span><b>Build a rescue plan</b><small>Time left + weak topics → plan</small></span></button>
            <button className="action" onClick={() => setView("quiz")}><Icon d={icons.quiz} /><span><b>Generate MCQs</b><small>5 questions from your lectures</small></span></button>
            <button className="action" onClick={() => setView("ask")}><Icon d={icons.chat} /><span><b>Ask the tutor</b><small>Explanations with sources</small></span></button>
          </div>
          {exam.weak?.length > 0 && (
            <>
              <div className="card-head sub"><h3>Your weak topics</h3></div>
              <div className="chips">{exam.weak.map((w) => <span key={w} className="chip">{w}</span>)}</div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

function Stat({ icon, label, value, sub, tone, bar }) {
  return (
    <div className={`stat ${tone || ""}`}>
      <span className="stat-icon"><Icon d={icons[icon]} /></span>
      <span className="stat-label">{label}</span>
      <b className="stat-value">{value}</b>
      <span className="stat-sub">{sub}</span>
      {bar != null && <span className="bar"><motion.span initial={{ width: 0 }} animate={{ width: `${bar * 100}%` }} transition={spring} /></span>}
    </div>
  );
}

function Lectures({ lectures, refresh }) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const input = useRef(null);

  async function upload(files) {
    setError("");
    for (const file of files) {
      setBusy(`Adding ${file.name} and re-indexing…`);
      try {
        const res = await fetch("/api/upload", { method: "POST", headers: { "X-Filename": encodeURIComponent(file.name) }, body: file });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
      } catch (e) { setError(friendlyError(e.message)); }
    }
    setBusy("");
    refresh();
  }

  return (
    <div className={`card drop ${drag ? "dragging" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); upload([...e.dataTransfer.files]); }}>
      <div className="card-head">
        <h3>Your lectures</h3>
        <button className="btn ghost sm" onClick={() => input.current?.click()} disabled={!!busy}><Icon d={icons.upload} size={16} /> Add lecture</button>
        <input ref={input} type="file" accept=".pdf,.pptx,.md,.txt" multiple hidden onChange={(e) => upload([...e.target.files])} />
      </div>
      {!lectures.custom && <p className="hint">No lectures uploaded yet. Showing the sample documents. Drop your lecture PDFs or slides here.</p>}
      {busy && <p className="hint busy"><span className="spinner" /> {busy}</p>}
      {error && <p className="hint err">{error}</p>}
      <ul className="lecture-list">
        {lectures.lectures.slice(0, 40).map((l) => (
          <li key={l.name}>
            <span className="file-badge">{l.name.split(".").pop().toUpperCase()}</span>
            <span className="lec-title" title={l.name}>{l.title}</span>
            <span className="muted sm">{l.chunks} parts</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ------------------------------------------------------------------ panic mode
function parsePlan(text) {
  const lines = (text || "").split("\n");
  const summary = [];
  const blocks = [];
  for (const line of lines) {
    const h = line.match(/^#{2,4}\s+(.*)/);
    if (h) {
      const [time, ...rest] = h[1].split("|");
      blocks.push({ time: rest.length ? time.trim() : "", topic: (rest.length ? rest.join("|") : time).trim(), body: [] });
    } else if (blocks.length) blocks[blocks.length - 1].body.push(line);
    else summary.push(line);
  }
  return { summary: summary.join("\n").trim(), blocks: blocks.map((b) => ({ ...b, body: b.body.join("\n").trim() })) };
}

const LOADING_STEPS = ["Checking how much time you have", "Searching your lectures", "Finding what depends on what", "Ordering topics by priority", "Writing your rescue plan"];

function Loading({ steps = LOADING_STEPS }) {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((n) => Math.min(n + 1, steps.length - 1)), 3500); return () => clearInterval(id); }, [steps]);
  return (
    <div className="loading card">
      <span className="spinner big" />
      <ul>
        {steps.map((s, j) => (
          <li key={s} className={j < i ? "done" : j === i ? "now" : ""}>
            {j < i ? <Icon d={icons.check} size={15} /> : <span className="bullet" />} {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PanicView({ lectures, exam, setExam, plan, setPlan, setView }) {
  const [editing, setEditing] = useState(!plan);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [weakInput, setWeakInput] = useState("");

  const t = timeLeft(exam.examAt);
  const maxHours = t ? Math.max(0.5, Math.floor(t.totalMin / 30) / 2) : 24;
  const valid = exam.examAt && t && t.ms > 0 && exam.studyHours > 0;

  function addWeak(v) {
    const items = v.split(",").map((s) => s.trim()).filter(Boolean);
    if (items.length) setExam((e) => ({ ...e, weak: [...new Set([...(e.weak || []), ...items])] }));
    setWeakInput("");
  }

  async function build(progress) {
    setBusy(true); setError("");
    try {
      const studyHours = Math.min(exam.studyHours, maxHours);
      const topicsOf = (title) => lectures.lectures.find((l) => l.title === title)?.topics || [];
      const data = await askAgent(panicQuestion({ ...exam, studyHours, ...progress, topicsOf }));
      setPlan({ answer: data.answer, sources: data.sources, seconds: data.seconds, tools: data.tools, stopped: data.stopped, done: [], at: Date.now() });
      setEditing(false);
    } catch (e) { setError(friendlyError(e.message)); }
    finally { setBusy(false); }
  }

  function replan() {
    const { blocks } = parsePlan(plan.answer);
    const done = blocks.filter((_, i) => plan.done?.includes(i)).map((b) => b.topic);
    const left = blocks.filter((_, i) => !plan.done?.includes(i)).map((b) => b.topic);
    build({ done, left });
  }

  if (busy) return (<><PanicHead t={t} exam={exam} /><Loading /></>);

  if (!editing && plan) return (
    <>
      <PanicHead t={t} exam={exam} />
      {error && <div className="banner error">{error}</div>}
      <PlanView plan={plan} setPlan={setPlan} onEdit={() => setEditing(true)} onReplan={replan} onQuiz={() => setView("quiz")} />
    </>
  );

  return (
    <>
      <PanicHead t={t} exam={exam} />
      {error && <div className="banner error">{error}</div>}
      <form className="card panic-form" onSubmit={(e) => { e.preventDefault(); if (valid) build(); }}>
        <div className="field">
          <label htmlFor="exam-at">When is your exam?</label>
          <input id="exam-at" type="datetime-local" value={exam.examAt} onChange={(e) => setExam((x) => ({ ...x, examAt: e.target.value }))} required />
          {exam.examAt && t && t.ms <= 0 && <small className="err">That time has already passed.</small>}
          {t && t.ms > 0 && <small className="muted">That's <b>{fmtLeft(t)}</b> from now.</small>}
        </div>

        <div className="field">
          <label htmlFor="study-hours">How many hours can you actually study? <b className="accent">{Math.min(exam.studyHours, maxHours)}h</b></label>
          <input id="study-hours" type="range" min="0.5" max={Math.min(24, maxHours)} step="0.5" value={Math.min(exam.studyHours, maxHours)}
            onChange={(e) => setExam((x) => ({ ...x, studyHours: Number(e.target.value) }))} />
          <small className="muted">Be honest: count sleep, food and the commute.</small>
        </div>

        <div className="field">
          <label>Which lectures are in the exam?</label>
          {lectures.lectures.length === 0 ? <small className="muted">No lectures yet. Add them on the Dashboard.</small> : (
            <div className="chips pick">
              {lectures.lectures.map((l) => {
                const on = exam.covered?.includes(l.title);
                return (
                  <button type="button" key={l.name} className={`chip ${on ? "on" : ""}`}
                    onClick={() => setExam((x) => ({ ...x, covered: on ? x.covered.filter((c) => c !== l.title) : [...(x.covered || []), l.title] }))}>
                    {on && <Icon d={icons.check} size={13} />} {l.title}
                  </button>
                );
              })}
            </div>
          )}
          <small className="muted">None selected = all lectures.</small>
        </div>

        <div className="field">
          <label htmlFor="weak-input">What don't you understand yet?</label>
          <div className="chip-input">
            {exam.weak?.map((w) => (
              <span key={w} className="chip red">{w}
                <button type="button" aria-label={`Remove ${w}`} onClick={() => setExam((x) => ({ ...x, weak: x.weak.filter((y) => y !== w) }))}><Icon d={icons.x} size={12} /></button>
              </span>
            ))}
            <input id="weak-input" value={weakInput} placeholder={exam.weak?.length ? "Add another…" : "e.g. entropy, random forest  (press Enter)"} dir="auto"
              onChange={(e) => setWeakInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addWeak(weakInput); } }}
              onBlur={() => addWeak(weakInput)} />
          </div>
        </div>

        <div className="form-foot">
          {plan && <button type="button" className="btn ghost" onClick={() => setEditing(false)}>Back to my plan</button>}
          <motion.button className="btn panic" disabled={!valid} whileTap={{ scale: 0.97 }}>
            <Icon d={icons.siren} /> Build my rescue plan
          </motion.button>
        </div>
      </form>
    </>
  );
}

function PanicHead({ t, exam }) {
  return (
    <header className="page-head">
      <div>
        <h1 className="panic-title"><span className="pulse sm"><Icon d={icons.siren} size={18} /></span> Panic Mode</h1>
        <p className="muted">Tell us the damage. We build the fastest way through it, from your own lectures.</p>
      </div>
      {t && t.ms > 0 && (
        <div className="countdown">
          <small>Exam in</small>
          <b>{fmtLeft(t)}</b>
          <small>{fmtDate(exam.examAt)}</small>
        </div>
      )}
    </header>
  );
}

function PlanView({ plan, setPlan, onEdit, onReplan, onQuiz }) {
  const { summary, blocks } = useMemo(() => parsePlan(plan.answer), [plan.answer]);
  const done = plan.done || [];
  const toggle = (i) => setPlan((p) => ({ ...p, done: done.includes(i) ? done.filter((x) => x !== i) : [...done, i] }));

  if (isIDK(plan.answer) && !blocks.length) return (
    <div className="card idk">
      <h3>Not in your lectures</h3>
      <p>The agent couldn't find these topics in your lecture files, so it won't make a plan up. Add the right lecture PDFs, or check the topic names.</p>
      <button className="btn" onClick={onEdit}>Edit my topics</button>
    </div>
  );

  return (
    <div className="plan">
      <div className="plan-top card">
        <div>
          <span className="eyebrow">Your rescue plan</span>
          {summary ? <RichText text={summary} sources={plan.sources} /> : <p>Here's the order to study in.</p>}
        </div>
        {blocks.length > 0 && (
          <div className="progress-ring" style={{ "--p": done.length / blocks.length }}>
            <span>{done.length}/{blocks.length}</span>
          </div>
        )}
      </div>

      {blocks.length === 0 ? (
        <div className="card"><RichText text={plan.answer} sources={plan.sources} /></div>
      ) : (
        <ol className="timeline">
          {blocks.map((b, i) => (
            <motion.li key={i} className={`block ${done.includes(i) ? "is-done" : ""}`}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: i * 0.06 }}>
              <button className="check" onClick={() => toggle(i)} aria-label={done.includes(i) ? "Mark not done" : "Mark done"}>
                {done.includes(i) && <Icon d={icons.check} size={14} />}
              </button>
              <div className="block-body">
                <div className="block-head">
                  {b.time && <span className="time">{b.time}</span>}
                  <b>{b.topic}</b>
                  {i === 0 && !done.includes(0) && <span className="tag">Start here</span>}
                </div>
                <RichText text={b.body} sources={plan.sources} />
              </div>
            </motion.li>
          ))}
        </ol>
      )}

      <Sources sources={plan.sources} />

      <div className="plan-actions">
        <button className="btn" onClick={onReplan}><Icon d={icons.refresh} size={16} /> Re-plan with my progress</button>
        <button className="btn ghost" onClick={onQuiz}><Icon d={icons.quiz} size={16} /> Quiz me</button>
        <button className="btn ghost" onClick={onEdit}>Change exam details</button>
        <span className="meta">{plan.seconds}s{plan.tools?.length ? ` · tools: ${[...new Set(plan.tools)].join(", ")}` : ""}</span>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ ask the tutor
const SUGGESTIONS = ["What is the difference between k-means and k-medoids?", "How does Apriori find frequent itemsets?", "What are the main concepts in this lecture?"];

// "this lecture", "the first lecture", "chapter 2"... are not search words. Tell the agent what they mean.
const VAGUE = /\b(this|that|the|first|second|third|1st|2nd|3rd|last)\s+(lecture|chapter|chap|slides?)\b|\b(lecture|chapter|chap|ch\.?)\s*\d+/i;

// "this lecture" / "the lecture" names no lecture at all (unlike "the first lecture" or "chapter 2").
const AMBIGUOUS = /\b(this|that|the|current)\s+(lecture|chapter|slides?)\b/i;

function withContext(q, lectures, focus) {
  const lecture = lectures.lectures.find((l) => l.title === focus);
  if (lecture) {
    const topics = lecture.topics?.slice(0, 14) || [];
    return `[Context: I'm asking about my lecture "${lecture.title}" (file ${lecture.name})${topics.length ? `. Its slides cover: ${topics.join("; ")}` : ""}. ` +
      "Search for these specific topics, never for the words \"this lecture\" or the lecture name.]\n" + q;
  }
  if (VAGUE.test(q) && lectures.lectures.length) {
    const list = lectures.lectures.map((l, i) => `${i + 1}. ${l.title} (file ${l.name}${l.topics?.length ? `; slides cover: ${l.topics.slice(0, 6).join("; ")}` : ""})`).join("\n");
    return `[Context: my lectures, in order:\n${list}\nIf I refer to a lecture by number or as "this lecture", use this list and search for its specific topics, never for the words "lecture" or "chapter".]\n` + q;
  }
  return q;
}

function AskView({ lectures }) {
  const [focus, setFocus] = useState(""); // "" = all lectures
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, busy]);

  async function ask(q) {
    if (!q.trim() || busy) return;
    setInput("");
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text: q }]);
    // "this lecture" with no lecture chosen: ask which one instead of guessing (no AI call needed).
    if (!focus && AMBIGUOUS.test(q) && lectures.lectures.length) {
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "bot", text: "Which lecture do you mean?", clarify: q }]);
      return;
    }
    run(q, focus);
  }

  function pick(title, q, msgId) {
    setFocus(title);
    setMessages((m) => m.map((x) => (x.id === msgId ? { ...x, clarify: null, text: `Which lecture do you mean? → ${title}` } : x)));
    run(q, title);
  }

  async function run(q, lectureTitle) {
    setBusy(true);
    try {
      const data = await askAgent(withContext(q, lectures, lectureTitle), history);
      setHistory(data.history);
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "bot", ...data, text: data.answer }]);
    } catch (e) {
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "bot", text: friendlyError(e.message), error: true }]);
    } finally { setBusy(false); }
  }

  return (
    <div className="ask">
      <header className="page-head">
        <div><h1>Ask the Tutor</h1><p className="muted">Every answer comes from your lectures, with the source. If it's not there, it says so.</p></div>
      </header>
      <div className="chat card">
        {messages.length === 0 && (
          <div className="suggestions">
            {SUGGESTIONS.map((s) => <button key={s} className="chip big" onClick={() => ask(s)}>{s}</button>)}
          </div>
        )}
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div key={m.id} className={`msg ${m.role} ${m.error ? "error" : ""} ${m.role === "bot" && isIDK(m.text) ? "idk" : ""}`}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
              {m.role === "bot" && isIDK(m.text) && <span className="idk-tag">Not in your lectures</span>}
              {m.role === "bot" ? <RichText text={m.text} sources={m.sources} /> : <div dir="auto">{m.text}</div>}
              {m.clarify && (
                <div className="chips clarify">
                  {lectures.lectures.map((l) => (
                    <button key={l.name} className="chip" disabled={busy} onClick={() => pick(l.title, m.clarify, m.id)}>{l.title}</button>
                  ))}
                </div>
              )}
              <Sources sources={m.sources} />
              {m.seconds !== undefined && <div className="meta">{m.seconds}s{m.tools?.length ? ` · ${[...new Set(m.tools)].join(", ")}` : ""}</div>}
            </motion.div>
          ))}
          {busy && <motion.div key="typing" className="msg bot typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><i /><i /><i /></motion.div>}
        </AnimatePresence>
        <div ref={endRef} />
      </div>
      <form className="composer" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
        <select className="lecture-pick" value={focus} onChange={(e) => setFocus(e.target.value)} aria-label="Which lecture are you asking about?">
          <option value="">All lectures</option>
          {lectures.lectures.map((l) => <option key={l.name} value={l.title}>{l.title}</option>)}
        </select>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your lectures…" dir="auto" autoFocus />
        <button className="btn" disabled={busy || !input.trim()}>Send</button>
      </form>
    </div>
  );
}

// ------------------------------------------------------------------ quiz
function parseQuiz(text) {
  const qs = [];
  for (const raw of (text || "").split("\n")) {
    const line = raw.trim();
    let m;
    if ((m = line.match(/^(?:\*\*)?Q?\s*(\d+)[.):]\s*(?:\*\*)?\s*(.+)/i)) && !/^[A-D][).]/.test(line)) {
      qs.push({ q: m[2].replace(/\*\*/g, ""), options: [], answer: null, cite: "" });
    } else if ((m = line.match(/^\(?([A-D])[).]\s*(.+)/)) && qs.length) {
      qs[qs.length - 1].options.push({ key: m[1], text: m[2] });
    } else if ((m = line.match(/answer\s*[:：]?\s*\(?([A-D])\)?\s*(.*)/i)) && qs.length) {
      qs[qs.length - 1].answer = m[1].toUpperCase();
      qs[qs.length - 1].cite = m[2];
    }
  }
  return qs.filter((q) => q.options.length >= 2 && q.answer);
}

function QuizView({ lectures, exam }) {
  const [topic, setTopic] = useState(exam.weak?.[0] || "");
  const [n, setN] = useState(5);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [picked, setPicked] = useState({});

  async function generate() {
    setBusy(true); setError(""); setPicked({});
    const lecture = lectures.lectures.find((l) => l.title === topic);
    // A chapter name is a bad search query ("Ch. 1 · Introduction" matches nothing), so quiz its slide topics instead.
    const subtopics = lecture?.topics?.length ? [...lecture.topics].sort(() => Math.random() - 0.5).slice(0, 3) : [];
    try { setResult(await askAgent(quizQuestion(topic, n, subtopics))); }
    catch (e) { setError(friendlyError(e.message)); }
    finally { setBusy(false); }
  }

  const qs = result ? parseQuiz(result.answer) : [];
  const answered = Object.keys(picked).length;
  const score = qs.filter((q, i) => picked[i] === q.answer).length;
  const topics = [...new Set([...(exam.weak || []), ...lectures.lectures.map((l) => l.title)])];

  return (
    <>
      <header className="page-head">
        <div><h1>Quiz Me</h1><p className="muted">Practice questions written from your lectures, so you know what you actually know.</p></div>
        {qs.length > 0 && <div className="countdown"><small>Score</small><b>{score}/{qs.length}</b><small>{answered} answered</small></div>}
      </header>

      <form className="card quiz-form" onSubmit={(e) => { e.preventDefault(); generate(); }}>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic, e.g. entropy (empty = whole lectures)" dir="auto" />
        <select value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="Number of questions">
          {[3, 5, 8].map((x) => <option key={x} value={x}>{x} questions</option>)}
        </select>
        <button className="btn" disabled={busy}><Icon d={icons.bolt} size={16} /> Generate MCQs</button>
        {topics.length > 0 && <div className="chips">{topics.map((t) => <button type="button" key={t} className={`chip ${t === topic ? "on" : ""}`} onClick={() => setTopic(t)}>{t}</button>)}</div>}
      </form>

      {error && <div className="banner error">{error}</div>}
      {busy && <Loading steps={["Searching your lectures", "Picking the key ideas", "Writing questions and wrong answers"]} />}

      {!busy && result && (qs.length === 0 ? (
        <div className={`card ${isIDK(result.answer) ? "idk" : ""}`}>
          {isIDK(result.answer) && <h3>Not in your lectures</h3>}
          <RichText text={result.answer} sources={result.sources} />
          <Sources sources={result.sources} />
        </div>
      ) : (
        <div className="quiz">
          {qs.map((q, i) => (
            <motion.div key={i} className="card q" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: i * 0.05 }}>
              <p className="q-text" dir="auto"><span className="q-n">{i + 1}</span> <QText text={q.q} sources={result.sources} /></p>
              <div className="options">
                {q.options.map((o) => {
                  const chosen = picked[i];
                  const state = chosen ? (o.key === q.answer ? "right" : o.key === chosen ? "wrong" : "") : "";
                  return (
                    <button key={o.key} className={`option ${state}`} disabled={!!chosen} onClick={() => setPicked((p) => ({ ...p, [i]: o.key }))} dir="auto">
                      <span className="opt-key">{o.key}</span> <QText text={o.text} sources={result.sources} />
                    </button>
                  );
                })}
              </div>
              {picked[i] && <p className={`verdict ${picked[i] === q.answer ? "right" : "wrong"}`}>
                {picked[i] === q.answer ? "Correct!" : `Not quite. The answer is ${q.answer}.`} <QText text={q.cite} sources={result.sources} />
              </p>}
            </motion.div>
          ))}
          <Sources sources={result.sources} />
        </div>
      ))}
    </>
  );
}

function QText({ text, sources }) {
  const cite = useCiter(sources);
  return <>{cite(text || "")}</>;
}
