"use client";
import { useState, useEffect, useRef, useMemo } from 'react';

export interface Project { name: string; url?: string; description: string; label?: string }
interface Props { projects: Project[]; summary?: string; title?: string; }

export default function ProjectsTyping({ projects, summary, title }: Props) {
  /* Linear step engine: steps = [title0, desc0, title1, desc1, ...].
     Each tick: type 1 char of summary (if any left) + 1 char of active step.
     Prevents skips and ensures strict ordering. */
  const steps = useMemo(() => {
    return projects.flatMap((p, index) => ([
      { kind: 'title' as const, project: index, text: p.name },
      { kind: 'desc'  as const, project: index, text: p.description }
    ]));
  }, [projects]);
  const [typedSummary, setTypedSummary] = useState("");
  const [titleProgress, setTitleProgress] = useState<string[]>(() => projects.map(() => ""));
  const [descProgress, setDescProgress] = useState<string[]>(() => projects.map(() => ""));
  const [stepIndex, setStepIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const stopRef = useRef(false);
  const stepIndexRef = useRef(0);
  const summaryLenRef = useRef(0);
  // Refs holding mutable progress to avoid race conditions / skipped steps
  const titleRef = useRef<string[]>(projects.map(() => ""));
  const descRef = useRef<string[]>(projects.map(() => ""));
  const summaryRef = useRef("");
  const speed = 28; // ms per tick
  const DEBUG = false; // set false to silence logs

  useEffect(() => {
    if (!isTyping) return;
    const id = setInterval(() => {
      // Stop requested: fill everything
      if (stopRef.current) {
        if (summary) {
          summaryRef.current = summary;
          setTypedSummary(summary);
          summaryLenRef.current = summary.length;
        }
        titleRef.current = projects.map(p => p.name);
        descRef.current = projects.map(p => p.description);
        setTitleProgress(titleRef.current.slice());
        setDescProgress(descRef.current.slice());
        stepIndexRef.current = steps.length;
        setStepIndex(stepIndexRef.current);
        setIsTyping(false);
        if (DEBUG) console.log('[typing] stop -> filled all');
        return;
      }

      // Summary typing
      if (summary && summaryRef.current.length < summary.length) {
        summaryRef.current = summary.slice(0, summaryRef.current.length + 1);
        summaryLenRef.current = summaryRef.current.length;
        setTypedSummary(summaryRef.current);
        if (DEBUG) console.log('[typing] summary char', summaryRef.current.length, '/', summary.length);
      }

      // Current step typing
      const idx = stepIndexRef.current;
      if (idx < steps.length) {
        const step = steps[idx];
        if (step.kind === 'title') {
          const cur = titleRef.current[step.project];
          if (cur.length < step.text.length) {
            titleRef.current = [...titleRef.current];
            titleRef.current[step.project] = step.text.slice(0, cur.length + 1);
            setTitleProgress(titleRef.current.slice());
            if (DEBUG) console.log('[typing] title', step.project, titleRef.current[step.project].length, '/', step.text.length);
            if (titleRef.current[step.project].length === step.text.length) {
              stepIndexRef.current += 1;
              setStepIndex(stepIndexRef.current);
              if (DEBUG) console.log('[typing] advance to step', stepIndexRef.current);
            }
          }
        } else { // desc
          const cur = descRef.current[step.project];
            if (cur.length < step.text.length) {
              descRef.current = [...descRef.current];
              descRef.current[step.project] = step.text.slice(0, cur.length + 1);
              setDescProgress(descRef.current.slice());
              if (DEBUG) console.log('[typing] desc', step.project, descRef.current[step.project].length, '/', step.text.length);
              if (descRef.current[step.project].length === step.text.length) {
                stepIndexRef.current += 1;
                setStepIndex(stepIndexRef.current);
                if (DEBUG) console.log('[typing] advance to step', stepIndexRef.current);
              }
            }
        }
      }

      // Completion check
      if (stepIndexRef.current >= steps.length) {
        const summaryDone = !summary || summaryRef.current.length >= summary.length;
        if (summaryDone) {
          setIsTyping(false);
          if (DEBUG) console.log('[typing] complete');
        }
      }
    }, speed);
    return () => clearInterval(id);
  }, [isTyping, speed, steps, projects, summary, DEBUG]);

  // Sync refs when external changes happen (e.g., projects array replaced)
  useEffect(() => { stepIndexRef.current = stepIndex; }, [stepIndex]);
  useEffect(() => { summaryLenRef.current = typedSummary.length; }, [typedSummary]);

  const stopAnimation = () => { stopRef.current = true; };

  return (
    <div className="cv-section">
      <div className="typing-controls"><button onClick={stopAnimation} disabled={!isTyping} className="stop-btn">stop-animation</button></div>
      {summary && (
        <div className="cv-subsection">
          <h2>Summary</h2>
          <p className="proj-desc dim" style={{whiteSpace:'pre-line'}}>
            {typedSummary}{isTyping && summary && typedSummary.length < summary.length && <span className="caret" aria-hidden="true">█</span>}
          </p>
        </div>
      )}
      <h2>{title || 'Selected Projects'}</h2>
      <div className="projects">
        {projects.map((p, i) => {
          const title = titleProgress[i];
          const desc = descProgress[i];
          // Determine active caret based on current step
          const step = steps[stepIndex];
          const typingTitle = isTyping && step?.kind === 'title' && step.project === i;
          const typingDesc = isTyping && step?.kind === 'desc' && step.project === i;
          return (
            <article key={p.name} className="proj">
              <header className="proj-header">
                <h3>{title}{typingTitle && <span className="caret" aria-hidden="true">█</span>}</h3>
                {p.url && <a className="proj-link" href={p.url} target="_blank" rel="noopener noreferrer">{p.label || 'Live'}</a>}
              </header>
              <p className="proj-desc dim">{desc}{typingDesc && <span className="caret" aria-hidden="true">█</span>}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
