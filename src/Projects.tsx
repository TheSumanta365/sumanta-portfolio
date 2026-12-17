import { useEffect, useState, useRef } from "react";
import { X, RotateCcw } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { projects, tools, profile } from "./data";
import { Logo } from "./Tech";
type Item = (typeof projects)[number];
function Diagram({ flow }: { flow: string[] }) {
  const [step, set] = useState(0);
  const [run, start] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!run) return;
    const timer = setTimeout(() => {
      if (step === flow.length - 1) start(false);
      else set(step + 1);
    }, 1800);
    return () => clearTimeout(timer);
  }, [step, run, flow]);
  return (
    <div className="diagram">
      <h3>Architecture</h3>
      <p>Conceptual workflow · local simulation</p>
      <ol className={run && !reduced ? "running" : ""}>
        {flow.map((name, i) => (
          <li key={name}>
            <button
              aria-pressed={step === i}
              onClick={() => {
                set(i);
                start(false);
              }}
            >
              <Logo name={name} />
              {name}
            </button>
          </li>
        ))}
      </ol>
      <p aria-live="polite">
        <strong>{flow[step]}</strong> · {tools[flow[step]][2]}
      </p>
      <div className="actions">
        <button
          className="primary"
          onClick={() => {
            if (step === flow.length - 1) set(0);
            start(!run);
          }}
        >
          {run ? "Pause" : "Start simulation"}
        </button>
        <button
          onClick={() => {
            set(0);
            start(true);
          }}
        >
          <RotateCcw /> Replay
        </button>
      </div>
    </div>
  );
}
function Case({ item, architecture }: { item: Item; architecture: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    if (architecture)
      el.querySelector(".diagram")?.scrollIntoView({ block: "nearest" });
    const previous = document.title;
    document.title = item.title + " | Sumanta Samanta";
    return () => {
      el.close();
      document.title = previous;
    };
  }, [item, architecture]);
  return (
    <dialog
      aria-labelledby="projectTitle"
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        closeCase();
      }}
    >
      <button className="close" aria-label="Close project" onClick={closeCase}>
        <X />
      </button>
      <h2 id="projectTitle">{item.title}</h2>
      <p>{item.goal}</p>
      <h3>Implementation</h3>
      <p>{item.approach}</p>
      <Diagram flow={item.flow} />
      <p>
        <strong>Expected behavior</strong> · {item.expected}
      </p>
      <Source item={item} />
    </dialog>
  );
}
function closeCase() {
  if (history.state?.project) history.back();
  else location.replace("#projects");
}
function Source({ item }: { item: Item }) {
  return (
    <a
      className="source"
      href={profile.github + "/" + item.repo}
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub repository ↗
    </a>
  );
}
export default function Projects() {
  const [hash, set] = useState(location.hash);
  useEffect(() => {
    const change = () => set(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const selected = projects.find((p) => hash.split("/")[1] === p.id);
  function open(id: string, diagram = false) {
    history.pushState(
      { project: true },
      "",
      "#projects/" + id + (diagram ? "/architecture" : ""),
    );
    set(location.hash);
  }
  return (
    <>
      <p>
        Personal projects · Select a case study to explore the deployment
        workflow.
      </p>
      <div className="cards">
        {projects.map((p) => (
          <article key={p.id}>
            <div className="mini">
              {p.flow.map((n) => (
                <span key={n} title={n}>
                  <Logo name={n} />
                </span>
              ))}
            </div>
            <h3>{p.title}</h3>
            <p>{p.goal}</p>
            <div className="actions">
              <button className="primary" onClick={() => open(p.id)}>
                View project
              </button>
              <button onClick={() => open(p.id, true)}>
                View architecture →
              </button>
            </div>
          </article>
        ))}
      </div>
      <h3 className="gitTitle">
        <a href={profile.github}>GitHub · TheSumanta365 ↗</a>
      </h3>
      {projects.map((p) => (
        <div key={p.id} className="repo">
          <span>
            {p.title} · {p.language}
          </span>
          <Source item={p} />
        </div>
      ))}
      {selected && (
        <Case item={selected} architecture={hash.endsWith("/architecture")} />
      )}
    </>
  );
}
