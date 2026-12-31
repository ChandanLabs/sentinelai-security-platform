"use client";

import { useEffect, useState } from "react";
import { Activity, AlertTriangle, ArrowRight, Bell, BrainCircuit, CircleCheck, CirclePause, CirclePlay, MousePointer2, Radar, ShieldCheck } from "lucide-react";

const scenes = [
  { title: "Observe the event stream", detail: "Incoming identity and infrastructure events are organized into a single analyst view.", label: "EVENT INGESTION", action: "Select suspicious authentication activity", x: "29%", y: "46%" },
  { title: "Correlate detection evidence", detail: "A deterministic rule match surfaces repeated authentication failures for investigation.", label: "RULE DETECTION", action: "Inspect AUTH-004 rule match", x: "74%", y: "37%" },
  { title: "Prioritize the anomaly", detail: "The anomaly signal is considered alongside rule severity to produce an explainable risk assessment.", label: "RISK ANALYSIS", action: "Review the risk explanation", x: "75%", y: "69%" },
  { title: "Move into analyst response", detail: "The alert is organized into an incident workflow. A human analyst remains responsible for the decision.", label: "INCIDENT RESPONSE", action: "Open the incident record", x: "30%", y: "80%" },
];

export default function DemoWalkthrough() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % scenes.length), 3600);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = scenes[step];

  return (
    <section className="relative z-10 border-y border-white/[.06] bg-[#090f1b]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.72fr_1.28fr] lg:items-center lg:px-10 lg:py-24">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[.24em] text-indigo-300">Product walkthrough · 60-second overview</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Watch a signal become an investigation.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-400">A guided, animated preview of the analyst workflow. Follow the cursor as it moves through event ingestion, detection evidence, risk analysis, and incident response.</p>
          <div className="mt-8 space-y-2">
            {scenes.map((scene, index) => (
              <button key={scene.label} onClick={() => { setStep(index); setPlaying(false); }} className={"flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition " + (step === index ? "border-indigo-300/25 bg-indigo-400/[.07]" : "border-white/[.06] bg-white/[.015] hover:border-white/15")}>
                <span className={"mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg font-mono text-[10px] " + (step === index ? "bg-indigo-400/15 text-indigo-200" : "bg-white/[.04] text-slate-500")}>0{index + 1}</span>
                <span className="min-w-0 flex-1"><span className={"block text-xs font-semibold " + (step === index ? "text-white" : "text-slate-300")}>{scene.title}</span><span className="mt-1 block text-[10px] leading-5 text-slate-500">{scene.detail}</span></span>
                {step === index && <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.8)]" />}
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button onClick={() => setPlaying((value) => !value)} className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-indigo-400" aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}>
              {playing ? <CirclePause size={14}/> : <CirclePlay size={14}/>} {playing ? "Pause walkthrough" : "Resume walkthrough"}
            </button>
            <button onClick={() => { setStep(0); setPlaying(true); }} className="rounded-lg border border-white/10 px-4 py-2.5 text-[11px] text-slate-300 transition hover:border-white/25">Replay</button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[32px] bg-indigo-500/[.10] blur-3xl"/>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1322] shadow-[0_35px_100px_-35px_rgba(0,0,0,.9)]">
            <div className="flex items-center justify-between border-b border-white/[.07] px-4 py-3">
              <div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-indigo-400/15 text-indigo-300"><ShieldCheck size={14}/></span><span className="text-[10px] font-semibold tracking-wide">SENTINELAI <span className="font-normal text-slate-500">/ SOC CONSOLE</span></span></div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-2.5 py-1 text-[8px] text-emerald-300"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"/> SIMULATED SESSION</span>
            </div>
            <div className="grid grid-cols-[108px_1fr] sm:grid-cols-[132px_1fr]">
              <aside className="border-r border-white/[.06] bg-[#09101d] p-3">
                <div className="mb-4 text-[8px] font-semibold tracking-[.16em] text-slate-600">WORKSPACE</div>
                {[["Overview",Activity],["Events",Radar],["Alerts",Bell],["Incidents",AlertTriangle]].map(([name, Icon], index) => {
                  const ItemIcon = Icon as typeof Activity;
                  const active = (step === 0 && index === 1) || (step === 1 && index === 1) || (step === 2 && index === 2) || (step === 3 && index === 3);
                  return <div key={name as string} className={"mb-1 flex items-center gap-2 rounded-md px-2 py-2 text-[9px] " + (active ? "bg-indigo-400/10 text-indigo-200" : "text-slate-500")}><ItemIcon size={11}/>{name as string}</div>;
                })}
                <div className="mt-8 rounded-lg border border-white/[.06] bg-white/[.02] p-2"><div className="text-[8px] text-slate-600">SYSTEM HEALTH</div><div className="mt-2 flex items-center gap-1.5 text-[9px] text-emerald-300"><CircleCheck size={10}/> Demo environment</div></div>
              </aside>
              <div className="min-w-0 p-3 sm:p-4">
                <div className="flex items-center justify-between"><div><div className="text-[9px] text-slate-500">SECURITY OPERATIONS / OVERVIEW</div><div className="mt-1 text-sm font-semibold">Threat activity</div></div><span className="rounded-md border border-white/10 px-2 py-1 text-[8px] text-slate-500">LAST 24 HOURS</span></div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[["EVENTS","1,284"],["OPEN ALERTS","08"],["RISK INDEX","72"]].map((item) => <div key={item[0]} className="rounded-lg border border-white/[.06] bg-white/[.025] p-2"><div className="text-[7px] tracking-wide text-slate-600">{item[0]}</div><div className="mt-1 text-base font-semibold tabular-nums">{item[1]}</div></div>)}
                </div>
                <div className="mt-3 rounded-lg border border-white/[.06] bg-white/[.02] p-3">
                  <div className="flex items-center justify-between"><span className="text-[9px] font-semibold text-slate-300">Recent security events</span><span className="text-[7px] text-slate-600">SYNTHETIC RECORDS</span></div>
                  {[["AUTH-004","Repeated login failures","CRITICAL","91"],["NET-012","Unusual outbound traffic","HIGH","76"],["IAM-003","Privilege modification","MEDIUM","48"]].map((event, index) => <div key={event[0]} className={"mt-2 grid grid-cols-[1fr_auto] items-center gap-2 rounded-md border p-2 transition-all duration-500 " + ((step === 0 && index === 0) || (step === 1 && index === 0) ? "border-rose-300/30 bg-rose-400/[.07]" : "border-white/[.04] bg-transparent")}><div className="min-w-0"><div className="font-mono text-[8px] text-indigo-300">{event[0]}</div><div className="mt-0.5 truncate text-[8px] text-slate-300">{event[1]}</div></div><span className={"text-[8px] font-semibold " + (index === 0 ? "text-rose-300" : index === 1 ? "text-orange-300" : "text-amber-200")}>{event[2]} · {event[3]}</span></div>)}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-white/[.06] bg-white/[.02] p-3"><div className="flex items-center gap-1.5 text-[8px] text-slate-500"><BrainCircuit size={10}/> DETECTION EVIDENCE</div><div className="mt-2 text-[9px] font-semibold text-indigo-200">AUTH-004 · Brute-force threshold</div><div className="mt-1 text-[8px] leading-4 text-slate-500">Repeated failures crossed the sample rule threshold.</div></div>
                  <div className="rounded-lg border border-white/[.06] bg-white/[.02] p-3"><div className="text-[8px] text-slate-500">RISK ASSESSMENT</div><div className="mt-2 text-lg font-semibold text-rose-300">91<span className="text-[8px] text-slate-600">/100</span></div><div className="mt-1 h-1 overflow-hidden rounded bg-white/10"><div className="h-full w-[91%] rounded bg-rose-400"/></div></div>
                </div>
              </div>
            </div>
            <div className="relative border-t border-white/[.07] bg-[#0a111e] px-4 py-3">
              <div className="flex items-center justify-between"><div><div className="text-[8px] font-semibold tracking-[.16em] text-indigo-300">{current.label}</div><div className="mt-1 text-[9px] text-slate-400">{current.action}</div></div><div className="font-mono text-[9px] text-slate-600">STEP 0{step + 1} / 04</div></div>
              <div className="mt-3 flex gap-1">{scenes.map((scene, index) => <span key={scene.label} className={"h-1 flex-1 rounded-full " + (index <= step ? "bg-indigo-400" : "bg-white/10")}/>)}</div>
            </div>
            <div className="pointer-events-none absolute z-20 transition-all duration-700 ease-in-out" style={{left: current.x, top: current.y}}>
              <MousePointer2 size={22} className="fill-white text-slate-950 drop-shadow-[0_2px_8px_rgba(0,0,0,.8)]"/>
              <span className="ml-3 -mt-1 inline-block rounded-md border border-indigo-300/25 bg-[#111d31]/95 px-2 py-1 text-[8px] font-medium text-indigo-100 shadow-xl">{current.action}</span>
            </div>
          </div>
          <p className="mt-3 text-center text-[9px] text-slate-600">Animated product walkthrough · Illustrative interface and synthetic data · Not a live monitoring session</p>
        </div>
      </div>
    </section>
  );
}
