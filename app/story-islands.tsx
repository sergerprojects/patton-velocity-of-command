"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  artifacts,
  campaigns,
  chapters,
  sourceById,
  timeline,
  type ArtifactRecord,
  type TimelineCategory,
} from "./story-data";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const assetPath = (path: string) => `${basePath}${path}`;

const RESUME_KEY = "patton-dossier:resume:v1";

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

type ResumeState = {
  version: 1;
  sectionId: string;
  progress: number;
  updatedAt: number;
};

export function CinematicEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("js");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
    );
    document.querySelectorAll("[data-reveal]").forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      root.classList.remove("js");
    };
  }, []);
  return null;
}

export function ProgressNavigator() {
  const [activeId, setActiveId] = useState(chapters[0].id);
  const [progress, setProgress] = useState(0);
  const [resume, setResume] = useState<ResumeState | null>(null);
  const [resumeHidden, setResumeHidden] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const active = chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .toSorted((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-24% 0px -62% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const height = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(height > 0 ? Math.min(100, Math.round((window.scrollY / height) * 100)) : 0);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    try {
      const raw = window.localStorage.getItem(RESUME_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as ResumeState;
      const fresh = Date.now() - parsed.updatedAt < 90 * 24 * 60 * 60 * 1000;
      if (parsed.version === 1 && fresh && parsed.progress >= 15) {
        window.setTimeout(() => setResume(parsed), 0);
      }
    } catch {
      // Storage is an enhancement. Corrupt or blocked storage fails silently.
    }
  }, []);

  useEffect(() => {
    if (progress < 15) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(
          RESUME_KEY,
          JSON.stringify({ version: 1, sectionId: activeId, progress, updatedAt: Date.now() }),
        );
      } catch {
        // Storage may be unavailable in private browsing or hardened browsers.
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [activeId, progress]);

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => {
    dialogRef.current?.close();
    menuButtonRef.current?.focus();
  };

  const continueReading = () => {
    if (!resume) return;
    document.getElementById(resume.sectionId)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    setResumeHidden(true);
  };

  const startOver = () => {
    try {
      window.localStorage.removeItem(RESUME_KEY);
    } catch {
      // Ignore storage failures.
    }
    setResume(null);
    setResumeHidden(true);
    document.getElementById("top")?.scrollIntoView({ behavior: scrollBehavior() });
  };

  return (
    <>
      <header className="progress-nav" aria-label="Story navigation">
        <a className="progress-brand" href="#top" aria-label="Patton, return to the beginning">
          <span className="progress-stars" aria-hidden="true">★★★★</span>
          <strong>PATTON</strong>
        </a>
        <div className="progress-current" aria-live="polite">
          <span>{active.number} / {active.short}</span>
          <small>{progress}% read</small>
        </div>
        <nav className="progress-chapters" aria-label="Life chapters">
          {chapters.map((chapter) => (
            <a key={chapter.id} href={`#${chapter.id}`} aria-current={activeId === chapter.id ? "location" : undefined}>
              <span>{chapter.number}</span>{chapter.short}
            </a>
          ))}
          <a href="#reading-room">Sources</a>
        </nav>
        <button ref={menuButtonRef} className="menu-trigger" type="button" onClick={openMenu} aria-label="Open chapter menu">
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <div className="progress-line" aria-hidden="true"><i style={{ width: `${progress}%` }} /></div>
      </header>

      <dialog ref={dialogRef} className="chapter-dialog" onCancel={closeMenu}>
        <div className="dialog-head">
          <div><span>FIELD INDEX</span><strong>Choose a chapter</strong></div>
          <button type="button" onClick={closeMenu} aria-label="Close chapter menu">Close ×</button>
        </div>
        <nav aria-label="All chapters">
          {chapters.map((chapter) => (
            <a key={chapter.id} href={`#${chapter.id}`} onClick={() => dialogRef.current?.close()}>
              <span>{chapter.number}</span>
              <strong>{chapter.label}</strong>
              <small>{chapter.years}</small>
            </a>
          ))}
          <a href="#reading-room" onClick={() => dialogRef.current?.close()}>
            <span>11</span><strong>Open the record</strong><small>Sources & method</small>
          </a>
        </nav>
      </dialog>

      {resume && !resumeHidden ? (
        <aside className="resume-banner" aria-label="Continue reading">
          <div><span>FIELD POSITION SAVED</span><strong>Continue at {chapters.find((c) => c.id === resume.sectionId)?.short ?? "your last chapter"} · {resume.progress}%</strong></div>
          <button type="button" onClick={continueReading}>Continue</button>
          <button type="button" onClick={startOver}>Start over</button>
          <button className="resume-dismiss" type="button" onClick={() => setResumeHidden(true)} aria-label="Dismiss resume prompt">×</button>
        </aside>
      ) : null}
    </>
  );
}

const categoryLabels: Record<"all" | TimelineCategory, string> = {
  all: "All",
  formation: "Formation",
  combat: "Combat",
  command: "Command",
  controversy: "Controversy",
  legacy: "Legacy",
};

export function TimelineExplorer() {
  const [filter, setFilter] = useState<"all" | TimelineCategory>("all");
  const visibleCount = filter === "all" ? timeline.length : timeline.filter((event) => event.category === filter).length;

  return (
    <div className="timeline-explorer">
      <div className="timeline-filters" role="group" aria-label="Filter the life timeline">
        {(Object.keys(categoryLabels) as ("all" | TimelineCategory)[]).map((category) => (
          <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
            {categoryLabels[category]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{visibleCount} events shown</p>
      <ol className="timeline-list">
        {timeline.map((event) => {
          const source = sourceById[event.sourceId];
          const shown = filter === "all" || event.category === filter;
          return (
            <li key={event.id} hidden={!shown}>
              <div className="timeline-date"><strong>{event.year}</strong><span>{event.date}</span></div>
              <div className="timeline-copy">
                <span className={`category category-${event.category}`}>{categoryLabels[event.category]}</span>
                <h3>{event.title}</h3>
                <p>{event.summary}</p>
                <a href={source.href} target="_blank" rel="noopener noreferrer">Evidence: {source.publisher} <span aria-hidden="true">↗</span></a>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function PersonaArchive() {
  const [mode, setMode] = useState<"persona" | "private">("persona");
  const personaRef = useRef<HTMLButtonElement>(null);
  const privateRef = useRef<HTMLButtonElement>(null);

  const selectMode = (next: "persona" | "private") => {
    setMode(next);
    (next === "persona" ? personaRef : privateRef).current?.focus();
  };

  const onModeKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    selectMode(event.key === "ArrowLeft" || event.key === "Home" ? "persona" : "private");
  };

  return (
    <div className={`persona-archive mode-${mode}`}>
      <div className="persona-controls" role="tablist" aria-label="Public and private Patton">
        <button ref={personaRef} id="persona-tab" role="tab" type="button" aria-selected={mode === "persona"} aria-controls="persona-panel" tabIndex={mode === "persona" ? 0 : -1} onClick={() => selectMode("persona")} onKeyDown={onModeKeyDown}>The persona</button>
        <button ref={privateRef} id="private-tab" role="tab" type="button" aria-selected={mode === "private"} aria-controls="private-panel" tabIndex={mode === "private" ? 0 : -1} onClick={() => selectMode("private")} onKeyDown={onModeKeyDown}>The private file</button>
      </div>
      <div id="persona-panel" role="tabpanel" aria-labelledby="persona-tab" tabIndex={0} hidden={mode !== "persona"}>
        <span className="persona-word">COMMAND</span>
        <h3>He made himself visible on purpose.</h3>
        <p>Polished helmet. Tailored uniform. Ivory-handled pistols. Profanity timed like artillery. The image was not an accident: Patton believed a commander had to be recognized, remembered, and felt.</p>
        <dl><div><dt>Function</dt><dd>Morale, authority, expectation</dd></div><div><dt>Risk</dt><dd>The performance could become vanity</dd></div></dl>
      </div>
      <div id="private-panel" role="tabpanel" aria-labelledby="private-tab" tabIndex={0} hidden={mode !== "private"}>
        <span className="persona-word">DOUBT</span>
        <h3>The archive refuses the marble statue.</h3>
        <p>Letters and diaries reveal tenderness toward Beatrice, compulsive self-grading, poetry, religious conviction, belief in reincarnation, fear of failure, and prejudice. The private man makes the public performance more intelligible—and more troubling.</p>
        <dl><div><dt>Witness</dt><dd>Beatrice and the family papers</dd></div><div><dt>Risk</dt><dd>Private certainty hardening into judgment</dd></div></dl>
      </div>
    </div>
  );
}

export function CampaignExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = campaigns[activeIndex];
  const source = sourceById[active.sourceId];

  const select = useCallback((index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % campaigns.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + campaigns.length) % campaigns.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = campaigns.length - 1;
    else return;
    event.preventDefault();
    select(next);
  };

  return (
    <div className="campaign-explorer">
      <div className="campaign-tabs" role="tablist" aria-label="Third Army campaign atlas">
        {campaigns.map((campaign, index) => (
          <button
            key={campaign.id}
            ref={(node) => { tabRefs.current[index] = node; }}
            id={`tab-${campaign.id}`}
            role="tab"
            type="button"
            aria-selected={activeIndex === index}
            aria-controls={`panel-${campaign.id}`}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span>0{index + 1}</span>{campaign.label}
          </button>
        ))}
      </div>
      <div className="campaign-board">
        <div className="atlas-map" aria-hidden="true">
          <div className="atlas-grid" />
          <div className={`atlas-route route-${active.id}`}><i /><i /><i /><i /><i /><i /></div>
          <span>CASABLANCA</span><span>TUNIS</span><span>PALERMO</span><span>AVRANCHES</span><span>METZ</span><span>PILSEN</span>
          <strong>{activeIndex + 1} / {campaigns.length}</strong>
        </div>
        {campaigns.map((campaign, index) => (
          <article
            key={campaign.id}
            id={`panel-${campaign.id}`}
            className="campaign-panel"
            role="tabpanel"
            aria-labelledby={`tab-${campaign.id}`}
            hidden={activeIndex !== index}
            tabIndex={0}
          >
            <p className="micro-label">OPERATION FILE / {campaign.dates}</p>
            <h3>{campaign.place}</h3>
            <dl>
              <div><dt>Problem</dt><dd>{campaign.problem}</dd></div>
              <div><dt>Method</dt><dd>{campaign.method}</dd></div>
              <div><dt>Result</dt><dd>{campaign.result}</dd></div>
              <div className="campaign-cost"><dt>Cost / limit</dt><dd>{campaign.cost}</dd></div>
            </dl>
            <a className="evidence-action" href={source.href} target="_blank" rel="noopener noreferrer">Open {source.kind.toLowerCase()} <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
    </div>
  );
}

const bastogneSteps = [
  {
    date: "16 DEC",
    title: "The offensive erupts",
    label: "German offensive",
    description: "German armies struck through the Ardennes. Bad weather grounded much Allied air power; thin American lines bent, fractured, and delayed the advance.",
    decision: "Third Army was still attacking east around the Saar. Its intelligence staff began refining options for a turn north.",
  },
  {
    date: "19 DEC",
    title: "The Verdun conference",
    label: "Verdun conference",
    description: "Eisenhower gathered his senior commanders. Patton offered a northward attack by three divisions in two days—a dramatic promise backed by staff work already underway.",
    decision: "Oscar Koch’s intelligence section and Hobart Gay’s staff had prepared multiple contingencies before Patton entered the room.",
  },
  {
    date: "22 DEC",
    title: "Third Army attacks north",
    label: "Attack begins",
    description: "Divisions disengaged, reoriented, and moved over winter roads. The attack met snow, ice, congestion, and determined German resistance.",
    decision: "The turn was not a single order but an army-scale conversion of plans, fuel, artillery, traffic, medical support, and command boundaries.",
  },
  {
    date: "26 DEC",
    title: "The corridor opens",
    label: "Corridor opens",
    description: "Creighton Abrams’s 37th Tank Battalion of the 4th Armored Division made contact at Bastogne. The corridor was narrow; fighting continued into January.",
    decision: "The 101st Airborne, Combat Command B of the 10th Armored, artillery, engineers, tank destroyers, and scattered units had held the perimeter. They were relieved—not passively rescued.",
  },
];

export function BastogneStepper() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = bastogneSteps[active];
  const move = (next: number) => {
    const index = Math.max(0, Math.min(bastogneSteps.length - 1, next));
    setActive(index);
    stepRefs.current[index]?.focus();
  };

  return (
    <div className="bastogne-stepper">
      <div className="bastogne-map-frame">
        <Image src={assetPath("/archive/bastogne-map.webp")} alt="Official U.S. Army map of the Bastogne defensive perimeter on December 24, 1944" fill sizes="(max-width: 768px) 100vw, 55vw" unoptimized />
        <div className={`map-state map-state-${active + 1}`} aria-hidden="true"><i /><i /><i /></div>
        <span className="map-file">MAP 4 / BASTOGNE / DEC 44</span>
      </div>
      <div className="bastogne-console">
        <ol aria-label="Four stages of the Bastogne counterstroke" onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(active + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(active - 1);
          }
        }}>
          {bastogneSteps.map((item, index) => (
            <li key={item.date}>
              <button ref={(node) => { stepRefs.current[index] = node; }} type="button" aria-current={active === index ? "step" : undefined} onClick={() => setActive(index)}>
                <span>{item.date}</span><strong>{item.label}</strong>
              </button>
            </li>
          ))}
        </ol>
        <div className="bastogne-readout" aria-live="polite">
          <span>STEP {active + 1} / 4</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
          <div><small>COMMAND REALITY</small><p>{step.decision}</p></div>
        </div>
        <div className="step-controls">
          <button type="button" onClick={() => move(active - 1)} disabled={active === 0}>← Previous</button>
          <button type="button" onClick={() => move(active + 1)} disabled={active === bastogneSteps.length - 1}>Next →</button>
        </div>
      </div>
    </div>
  );
}

export function ObjectsStrip() {
  const [selected, setSelected] = useState<ArtifactRecord | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const stripRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  const close = () => {
    const id = selected?.id;
    dialogRef.current?.close();
    setSelected(null);
    if (id) triggerRefs.current[id]?.focus();
  };

  const nudge = (direction: number) => stripRef.current?.scrollBy({ left: direction * 320, behavior: scrollBehavior() });

  return (
    <div className="objects-browser">
      <div className="objects-controls">
        <button type="button" onClick={() => nudge(-1)} aria-label="Previous objects">←</button>
        <button type="button" onClick={() => nudge(1)} aria-label="Next objects">→</button>
      </div>
      <ul ref={stripRef}>
        {artifacts.map((artifact) => (
          <li key={artifact.id}>
            <button
              ref={(node) => { triggerRefs.current[artifact.id] = node; }}
              type="button"
              onClick={() => setSelected(artifact)}
            >
              <span className="object-mark">{artifact.mark}</span>
              {artifact.image ? <Image src={assetPath(artifact.image)} alt="" fill sizes="300px" unoptimized /> : <span className="object-glyph" aria-hidden="true">{artifact.name.slice(0, 1)}</span>}
              <span className="object-copy"><small>{artifact.date}</small><strong>{artifact.name}</strong><span>{artifact.significance}</span><i>Open object file ↗</i></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialogRef} className="object-dialog" onCancel={close}>
        {selected ? (
          <div>
            <button className="object-close" type="button" onClick={close} aria-label="Close object file">Close ×</button>
            <div className="object-dialog-media">
              {selected.image ? <Image src={assetPath(selected.image)} alt={selected.imageAlt ?? ""} fill sizes="(max-width: 720px) 100vw, 48vw" unoptimized /> : <span aria-hidden="true">{selected.name.slice(0, 1)}</span>}
            </div>
            <div className="object-dialog-copy">
              <span>{selected.mark} · {selected.date}</span>
              <h3>{selected.name}</h3>
              <p className="object-significance">{selected.significance}</p>
              <p>{selected.record}</p>
              <div><small>PROVENANCE</small><p>{selected.provenance}</p></div>
              <a href={sourceById[selected.sourceId].href} target="_blank" rel="noopener noreferrer">Open evidence <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
