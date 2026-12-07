import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiCheck, FiLock, FiMaximize2, FiPause, FiPlay, FiSmartphone } from "react-icons/fi";
import "./demo.css";

const SCENE_MS = 4800;
const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Plays only while visible — saves battery and keeps the page smooth. */
function useInView(ref, threshold = 0.35) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

/* ---------------- scenes ---------------- */
function Dashboard({ s }) {
  const max = Math.max(...s.bars);
  return (
    <div className="dDash">
      <aside className="dSide">
        <span className="dLogo" />
        {s.nav.map((n, i) => <span key={n} className={`dNav ${i === 0 ? "on" : ""}`} style={{ "--i": i }}>{n}</span>)}
      </aside>
      <div className="dMain">
        <div className="dHead"><strong>{s.title}</strong><span className="dSearch" /></div>
        <div className="dStats">
          {s.stats.map(([k, v], i) => (
            <div key={k} className="dStat" style={{ "--i": i }}><small>{k}</small><b>{v}</b></div>
          ))}
        </div>
        <div className="dLower">
          <div className="dChart">
            {s.bars.map((b, i) => <span key={i} style={{ "--h": `${(b / max) * 100}%`, "--i": i }} />)}
          </div>
          <ul className="dRows">
            {s.rows.map(([a, b, st], i) => (
              <li key={a} style={{ "--i": i }}>
                <span><b>{a}</b><small>{b}</small></span>
                <em className={`dPill p${st}`}>{st}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span className="dCursor dCursorDash" />
    </div>
  );
}

function Login({ s }) {
  return (
    <div className="dLogin">
      <div className="dLoginCard">
        <span className="dBrand">{s.app}</span>
        <div className="dTabs">{s.roles.map((r, i) => <span key={r} className={i === 0 ? "on" : ""}>{r}</span>)}</div>
        <label>Email</label>
        <div className="dInput"><span className="dType" style={{ "--chars": s.user.length }}>{s.user}</span></div>
        {s.otp ? (
          <>
            <label>One-time code</label>
            <div className="dOtp">{[4, 8, 1, 9, 2, 6].map((d, i) => <span key={i} style={{ "--i": i }}>{d}</span>)}</div>
          </>
        ) : (
          <>
            <label>Password</label>
            <div className="dInput"><span className="dDots">••••••••••</span></div>
          </>
        )}
        <div className="dBtn"><span>Sign in</span><FiCheck className="dOk" /></div>
      </div>
      <span className="dCursor dCursorLogin" />
      <div className="dToast"><FiLock /> Signed in securely</div>
    </div>
  );
}

function Flow({ s }) {
  return (
    <div className="dFlow">
      <p className="dFlowTitle"><span className="dMethod">LIVE</span>{s.title}</p>
      <div className="dNodes" style={{ "--n": s.nodes.length }}>
        {s.nodes.map((n, i) => (
          <React.Fragment key={n}>
            <div className="dNode" style={{ "--i": i }}><span className="dNodeDot" />{n}</div>
            {i < s.nodes.length - 1 && <div className="dWire" style={{ "--i": i }}><span className="dPacket" /></div>}
          </React.Fragment>
        ))}
      </div>
      <div className="dBadge"><FiCheck /> {s.badge}</div>
    </div>
  );
}

function Services({ s }) {
  return (
    <div className="dSvc">
      <p className="dFlowTitle"><span className="dMethod">EUREKA</span>{s.title}</p>
      <div className="dSvcGrid">
        {s.items.map((it, i) => (
          <span key={it} className="dSvcItem" style={{ "--i": i }}><i />{it}-service</span>
        ))}
      </div>
    </div>
  );
}

function Chart({ s }) {
  const d = "M0,120 C40,118 60,96 90,92 S150,60 180,64 S240,30 270,38 S330,72 360,58 S420,20 450,26 S510,54 540,48 L600,44";
  return (
    <div className="dChartScene">
      <div className="dHead"><strong>{s.title}</strong><span className="dChip">Previous day</span></div>
      <div className="dKpis">{s.kpis.map(([k, v], i) => <div key={k} style={{ "--i": i }}><small>{k}</small><b>{v}</b></div>)}</div>
      <svg viewBox="0 0 600 150" preserveAspectRatio="none" className="dLine">
        <defs>
          <linearGradient id="dArea" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--acc)" stopOpacity=".45" />
            <stop offset="1" stopColor="var(--acc)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 70, 110].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} className="dGrid" />)}
        <path d={`${d} L600,150 L0,150 Z`} fill="url(#dArea)" className="dAreaPath" />
        <path d={d} className="dPath" pathLength="1" />
        <circle r="5" className="dDot"><animateMotion dur="3.6s" repeatCount="indefinite" path={d} /></circle>
      </svg>
    </div>
  );
}

function Api({ s }) {
  return (
    <div className="dApi">
      <div className="dEndpoint"><span className={`dVerb v${s.method}`}>{s.method}</span><code>{s.path}</code><span className="dTry">Execute</span></div>
      <div className="dPanes">
        <div className="dPane"><small>Request body</small>
          <pre>{s.request.map((l, i) => <span key={i} style={{ "--i": i }}>{l}{"\n"}</span>)}</pre>
        </div>
        <div className="dPane dResp"><small>Response <em>{s.code}</em></small>
          <pre>{s.response.map((l, i) => <span key={i} style={{ "--i": i + 6 }}>{l}{"\n"}</span>)}</pre>
        </div>
      </div>
      <span className="dCursor dCursorApi" />
    </div>
  );
}

function Code({ s }) {
  return (
    <div className="dCode">
      <div className="dFile">{s.file}</div>
      <pre>{s.lines.map((l, i) => (
        <span key={i} style={{ "--i": i }}><i>{String(i + 1).padStart(2, " ")}</i>{highlight(l)}{"\n"}</span>
      ))}</pre>
    </div>
  );
}
function highlight(line) {
  const parts = line.split(/(@\w+|\b(?:public|private|final|class|return)\b|"[^"]*")/g);
  return parts.map((p, i) =>
    p.startsWith("@") ? <b key={i} className="kAnn">{p}</b>
      : /^(public|private|final|class|return)$/.test(p) ? <b key={i} className="kKw">{p}</b>
      : p.startsWith('"') ? <b key={i} className="kStr">{p}</b> : p);
}

function Qr({ s }) {
  const cells = useMemo(() => Array.from({ length: 121 }, (_, i) => ((i * 37 + (i % 7) * 11) % 5) < 2), []);
  return (
    <div className="dQrScene">
      <div className="dQrCard">
        <strong>{s.title}</strong>
        <div className="dQr">
          {cells.map((on, i) => <span key={i} className={on ? "on" : ""} style={{ "--i": i }} />)}
          <i className="eye e1" /><i className="eye e2" /><i className="eye e3" />
        </div>
        <small>Waiting for your phone…</small>
      </div>
      <div className="dPhone">
        <FiSmartphone className="dPhoneIcon" />
        <div className="dFinger"><span /><span /><span /></div>
        <b>Passkey saved</b>
      </div>
    </div>
  );
}

const SCENES = { dashboard: Dashboard, login: Login, flow: Flow, services: Services, chart: Chart, api: Api, code: Code, qr: Qr };

/* ---------------- player ---------------- */
export default function Demo({ demo, title }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const inView = useInView(ref);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState(0);
  const [full, setFull] = useState(false);
  const scenes = demo.scenes || [];
  const chapters = demo.chapters || [];
  const playing = (inView || full) && !paused && !prefersReduced();

  useEffect(() => {
    if (demo.video || !playing || scenes.length < 2) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % scenes.length), SCENE_MS);
    return () => clearTimeout(t);
  }, [idx, playing, scenes.length, demo.video]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.play().catch(() => {}); else v.pause();
  }, [playing]);

  /* Video with chapters: native controls only in full screen, then back to autoplay. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !chapters.length) return;
    const sync = () => {
      const isFull = (document.fullscreenElement || document.webkitFullscreenElement) === v;
      v.controls = isFull;
      setFull(isFull);
      if (!isFull && playing && v.paused) v.play().catch(() => {});
    };
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    v.addEventListener("webkitendfullscreen", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
      v.removeEventListener("webkitendfullscreen", sync);
    };
  }, [playing, chapters.length]);

  let chapter = -1;
  chapters.forEach((c, i) => { if (time >= c.at) chapter = i; });
  const ch = chapters[chapter];

  const jump = (i) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = chapters[i].at + (i ? 0.3 : 0);
    setTime(chapters[i].at);
    setPaused(false);
  };

  const watchFull = () => {
    const v = videoRef.current;
    if (!v) return;
    setPaused(false);
    const enter = v.requestFullscreen || v.webkitRequestFullscreen;
    if (enter) Promise.resolve(enter.call(v)).catch(() => {});
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };

  const scene = scenes[idx];
  const Scene = scene && SCENES[scene.kind];

  return (
    <figure ref={ref} className={`demo ${playing ? "isPlaying" : "isPaused"}`} style={{ "--acc": demo.accent }}
      aria-label={`${title} — animated product demo`}>
      <div className="demoBar">
        <span className="demoDots"><i /><i /><i /></span>
        <span className="demoUrl"><FiLock /> {ch?.url || demo.url}</span>
        <span className="demoLive"><span className="demoRec" />{demo.badge || (demo.video ? "Screen recording" : "Auto demo")}</span>
      </div>
      <div className="demoScreen" style={demo.ratio ? { aspectRatio: demo.ratio } : undefined}>
        {demo.video ? (
          <video ref={videoRef} src={demo.video} poster={demo.poster} muted loop playsInline preload="none"
            onTimeUpdate={chapters.length ? (e) => setTime(e.currentTarget.currentTime) : undefined} />
        ) : (
          Scene && <div className="demoScene" key={idx}><Scene s={scene} /></div>
        )}
        {!demo.video && <span className="demoTag">Demo data</span>}
        {chapters.length > 0 && (
          <div className="demoChapters">
            {chapters.map((c, i) => {
              const end = chapters[i + 1]?.at ?? demo.duration;
              const p = i < chapter ? 1 : i > chapter ? 0 : Math.min(1, (time - c.at) / (end - c.at));
              return (
                <button type="button" key={c.name} style={{ flexGrow: end - c.at }} onClick={() => jump(i)}
                  title={c.name} aria-label={`Jump to ${c.name}`} aria-current={i === chapter ? "step" : undefined}>
                  <span><i style={{ transform: `scaleX(${p})` }} /></span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <figcaption className="demoFoot">
        <button type="button" className="demoPlay" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play demo" : "Pause demo"}>
          {paused ? <FiPlay /> : <FiPause />}
        </button>
        {demo.video ? (
          ch ? (
            <>
              <span className="demoCaption demoCaptionWrap" key={chapter}><b>{ch.name}</b> · {ch.text}</span>
              <button type="button" className="demoPlay" onClick={watchFull} aria-label="Watch full screen" title="Watch full screen">
                <FiMaximize2 />
              </button>
            </>
          ) : (
            <span className="demoCaption">Tour of the live website</span>
          )
        ) : (
          <>
            <span className="demoCaption" key={idx}>{scene?.caption}</span>
            <span className="demoTrack">
              {scenes.map((sc, i) => (
                <button type="button" key={i} aria-label={`Show: ${sc.caption}`} onClick={() => setIdx(i)}
                  className={i < idx ? "done" : i === idx ? "now" : ""}>
                  <span style={{ animationDuration: `${SCENE_MS}ms` }} key={i === idx ? `n${idx}` : i} />
                </button>
              ))}
            </span>
          </>
        )}
      </figcaption>
    </figure>
  );
}
