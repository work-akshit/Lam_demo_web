import Image from "next/image";
import type { ComponentType, ReactNode, SVGProps } from "react";
import VitalTrace from "@/components/checks/VitalTrace";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  CheckIcon,
  HeadsetIcon,
  HeartIcon,
  LungsIcon,
  MicIcon,
  VideoIcon,
} from "@/components/icons";
import type { Dictionary } from "@/i18n/get-dictionary";
import lamLogo from "@/assets/lam-logo.png";
import throatImage from "@/assets/partners/throat-image.webp";
import throatScreen from "@/assets/partners/throat-capture-screen.webp";
import vitalsPink from "@/assets/icons/check-vitals-pink.png";
import lungsBlue from "@/assets/icons/check-lungs-blue.png";
import coughPink from "@/assets/icons/check-cough-pink.png";
import summaryPink from "@/assets/icons/check-summary-pink.png";
import throatBlue from "@/assets/icons/check-throat-blue.png";

/*
 * Partner visuals (spec 7, "Partner assets"): design mockups drawn in HTML/SVG, not app captures.
 * Demo data only: a fictional child, made-up but plausible numbers, no real patient images,
 * no findings that read as a diagnosis. Each visual is one image to assistive tech (role="img").
 */

type Mock = Dictionary["partnersPages"]["mock"];

// Demo values shared by every mockup so the pages tell one consistent story.
const DEMO = { heartRate: 112, breathingRate: 26, cough: "0:08" };

/**
 * 3D icons from the LAM app design (Figma "Demo_Lam" exports, same set as the parent site's
 * checks ribbon), alternating pink and blue. The symptom summary has no app icon: its
 * clipboard (check-summary-pink.png) was drawn to match the set.
 */
export const captureIcons = {
  heartRate: vitalsPink,
  breathingRate: lungsBlue,
  cough: coughPink,
  throat: throatBlue,
  summary: summaryPink,
};

/** Throat image from the app's guided capture (Throat Check screen). */
export function ThroatImage({ className = "" }: { className?: string }) {
  return <Image className={`p-throat__img ${className}`} src={throatImage} alt="" sizes="180px" />;
}

/** Flat figures: a parent with a child on their lap (no lifestyle stock). */
export function People({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 170" aria-hidden="true">
      <circle cx="96" cy="58" r="26" fill="#c9e9f2" />
      <path d="M40 170c0-44 25-70 56-70s56 26 56 70z" fill="#c9e9f2" />
      <circle cx="150" cy="96" r="19" fill="#fbd3d8" />
      <path d="M112 170c0-30 17-50 38-50s38 20 38 50z" fill="#fbd3d8" />
    </svg>
  );
}

/** Cough waveform: bars that breathe while "recording". */
export function CoughWave({ bars = 28, playing = false }: { bars?: number; playing?: boolean }) {
  // a cough: two bursts with quiet in between (deterministic, so server and client match)
  const h = Array.from({ length: bars }, (_, i) => {
    const x = i / (bars - 1);
    const burst = Math.exp(-((x - 0.28) ** 2) / 0.006) + 0.8 * Math.exp(-((x - 0.66) ** 2) / 0.008);
    return Math.round(14 + 80 * Math.min(1, burst) + ((i * 37) % 11));
  });
  const row = h.map((v, i) => <i key={i} style={{ height: `${v}%`, animationDelay: `${(i % 7) * -0.13}s` }} />);
  return (
    <span className={playing ? "p-wave p-wave--play" : "p-wave"} aria-hidden="true">
      {row}
      {/* playing: the same bars in the "played" colour, revealed left to right in step with the timer */}
      {playing && <span className="p-wave__played">{row}</span>}
    </span>
  );
}

function Label({ Icon, children }: { Icon?: ComponentType<SVGProps<SVGSVGElement>>; children: ReactNode }) {
  return (
    <span className="p-label">
      {Icon && <Icon />}
      {children}
    </span>
  );
}

function Vital({ m, kind }: { m: Mock; kind: "heart" | "breath" }) {
  const heart = kind === "heart";
  return (
    <div className={`p-vital p-vital--${kind}`}>
      <Label Icon={heart ? HeartIcon : LungsIcon}>{heart ? m.heartRate : m.breathingRate}</Label>
      <span className="p-vital__value">
        {heart ? DEMO.heartRate : DEMO.breathingRate} <small>{heart ? m.bpm : m.perMin}</small>
      </span>
      <VitalTrace kind={kind} className="p-vital__trace" />
    </div>
  );
}

/** Window chrome: a light product frame (spec: white + 1px #E3E6E9, soft shadow). */
function Frame({
  title,
  tag,
  num,
  className = "",
  children,
}: {
  title: string;
  tag?: ReactNode;
  /** step number in a flow (nurse lines: 1 text link, 2 capture, 3 nurse screen) */
  num?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`p-frame ${className}`}>
      {num && <span className="p-num">{num}</span>}
      <div className="p-frame__bar">
        <span className="p-frame__dots">
          <i />
          <i />
          <i />
        </span>
        <b>{title}</b>
        {tag}
      </div>
      {children}
    </div>
  );
}

/** Phone frame with a status bar; the screen content is passed in. */
function Phone({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`p-phone ${className}`}>
      <span className="p-phone__island" />
      <div className="p-phone__screen">{children}</div>
    </div>
  );
}

/* ---------------- Clinician summary (Partners home hero, How it works sample) ---------------- */

export function ClinicianSummary({ m, className = "" }: { m: Mock; className?: string }) {
  return (
    <Frame
      className={`p-summary ${className}`}
      title={m.summaryTitle}
      tag={<span className="p-tag">{m.demo}</span>}
    >
      <div className="p-summary__body">
        <div className="p-summary__child">
          <span className="p-avatar">D</span>
          <span>
            <b>{m.child}</b>
            <span className="p-muted">{m.captured}</span>
          </span>
        </div>
        <div className="p-summary__vitals">
          <Vital m={m} kind="heart" />
          <Vital m={m} kind="breath" />
        </div>
        <div className="p-summary__media">
          <div className="p-tile p-cough">
            <Label Icon={MicIcon}>{m.cough}</Label>
            <span className="p-cough__row">
              <span className="p-cough__play" />
              <CoughWave playing />
              {/* counts 0:00 → 0:08 in a loop with the waveform (CSS); static 0:08 otherwise */}
              <span className="p-cough__time">
                <span className="p-cough__static">{DEMO.cough}</span>
              </span>
            </span>
          </div>
          <div className="p-tile p-throat">
            <Label>{m.throat}</Label>
            <ThroatImage />
          </div>
        </div>
        <div className="p-tile p-summary__symptoms">
          <Label>{m.symptoms}</Label>
          <ul>
            {m.symptomList.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/** The parent's phone during capture (SDK or hosted link): the app's Throat Check screen. */
export function ThroatCapturePhone({ className = "" }: { className?: string }) {
  return (
    <Phone className={`p-capture ${className}`}>
      <Image className="p-capture__screen" src={throatScreen} alt="" sizes="180px" />
      <span className="p-capture__scan" />
    </Phone>
  );
}

/** Partners home hero: the clinician summary, with the parent's capture phone in front. */
export function HeroVisual({ m, label }: { m: Mock; label: string }) {
  return (
    <div className="p-visual p-visual--hero" role="img" aria-label={label}>
      <ClinicianSummary m={m} />
      <ThroatCapturePhone className="p-visual__phone" />
      {/* findings arriving from the parent's phone */}
      <span className="p-chip p-chip--heart">
        <Image src={vitalsPink} alt="" width={36} height={36} />
        <span>
          <span className="p-muted">{m.heartRate}</span>
          <b>
            {DEMO.heartRate} <small>{m.bpm}</small>
          </b>
        </span>
      </span>
      <span className="p-chip p-chip--throat">
        <Image src={throatBlue} alt="" width={36} height={36} />
        <span>
          <span className="p-muted">{m.throat}</span>
          <b className="p-chip__ok">
            <CheckIcon />
            {m.quality}
          </b>
        </span>
      </span>
    </div>
  );
}

/* ---------------- Nurse lines: SMS on the phone → capture → nurse screen ---------------- */

export function NurseVisual({ m, label }: { m: Mock; label: string }) {
  return (
    <div className="p-visual p-visual--nurse" role="img" aria-label={label}>
      <Frame
        className="p-nurse"
        title={m.nurseScreen}
        num={3}
        tag={
          <span className="p-tag p-tag--live">
            <HeadsetIcon />
            {m.onCall}
          </span>
        }
      >
        <div className="p-nurse__body">
          <div className="p-summary__child">
            <span className="p-avatar">D</span>
            <span>
              <b>{m.child}</b>
              <span className="p-muted">{m.captured}</span>
            </span>
          </div>
          <div className="p-summary__vitals">
            <Vital m={m} kind="heart" />
            <Vital m={m} kind="breath" />
          </div>
          <div className="p-summary__media">
            <div className="p-tile p-cough">
              <Label Icon={MicIcon}>{m.cough}</Label>
              <span className="p-cough__row">
                <span className="p-cough__play" />
                <CoughWave bars={20} />
              </span>
            </div>
            <div className="p-tile p-throat">
              <Label>{m.throat}</Label>
              <ThroatImage />
            </div>
          </div>
        </div>
      </Frame>

      {/* 1. the text link, as it arrives in the parent's messages app */}
      <Phone className="p-sms">
        <span className="p-num">1</span>
        <span className="p-sms__status">
          <b>9:41</b>
          <svg viewBox="0 0 34 10" aria-hidden="true">
            <rect x="0" y="6" width="2.6" height="4" rx="0.8" />
            <rect x="4" y="4" width="2.6" height="6" rx="0.8" />
            <rect x="8" y="2" width="2.6" height="8" rx="0.8" />
            <rect x="12" y="0" width="2.6" height="10" rx="0.8" />
            <rect x="19" y="1" width="13" height="8" rx="2.2" fill="none" stroke="currentColor" />
            <rect x="20.6" y="2.6" width="8" height="4.8" rx="1" />
          </svg>
        </span>
        <span className="p-sms__head">
          <span className="p-sms__avatar">
            <HeadsetIcon />
          </span>
          <b>{m.smsFrom}</b>
        </span>
        <span className="p-sms__thread">
          <span className="p-sms__time">9:41</span>
          <span className="p-sms__bubble">{m.smsText}</span>
          <span className="p-sms__card">
            <span className="p-sms__art">
              <Image className="p-sms__logo" src={lamLogo} alt="" sizes="90px" />
              <span className="p-sms__icons">
                {[captureIcons.heartRate, captureIcons.breathingRate, captureIcons.cough, captureIcons.throat].map((src, i) => (
                  <Image key={i} src={src} alt="" width={24} height={24} />
                ))}
              </span>
            </span>
            <span className="p-sms__cta">
              {m.smsButton}
              <ArrowRightIcon />
            </span>
          </span>
        </span>
        <span className="p-sms__compose">
          <i />
          <span className="p-sms__send">
            <ArrowUpIcon />
          </span>
        </span>
      </Phone>

      {/* 2. the guided capture (cough step) */}
      <div className="p-step-card">
        <span className="p-num">2</span>
        <span className="p-step-card__of">{m.stepOf}</span>
        <b>{m.coughTitle}</b>
        <span className="p-step-card__rec">
          <i />
          {m.record}
        </span>
        <CoughWave bars={22} />
        <span className="p-muted">{m.coughHint}</span>
      </div>

    </div>
  );
}

/* ---------------- Virtual care: the video visit with an exam panel ---------------- */

export function VirtualVisual({ m, label }: { m: Mock; label: string }) {
  return (
    <div className="p-visual p-visual--virtual" role="img" aria-label={label}>
      <Frame
        className="p-visit"
        title={m.videoVisit}
        tag={
          <span className="p-tag p-tag--live">
            <i className="p-live-dot" />
            {m.live}
          </span>
        }
      >
        <div className="p-visit__body">
          <div className="p-visit__video">
            <People className="p-visit__people" />
            <span className="p-visit__self">
              <VideoIcon />
            </span>
          </div>
          <div className="p-visit__panel">
            <span className="p-visit__panel-title">{m.examPanel}</span>
            <Vital m={m} kind="heart" />
            <Vital m={m} kind="breath" />
            <div className="p-tile p-throat">
              <Label>{m.throatCapture}</Label>
              <ThroatImage />
              <span className="p-capture__ok">
                <CheckIcon />
                {m.quality}
              </span>
            </div>
          </div>
        </div>
      </Frame>
    </div>
  );
}

/* ---------------- Triage engines & API: SDK capture screen + JSON response ---------------- */

// Illustrative response: data and capture quality only, no diagnostic fields.
const K = ({ children }: { children: ReactNode }) => <span className="p-json__k">{children}</span>;
const V = ({ children }: { children: ReactNode }) => <span className="p-json__v">{children}</span>;
const N = ({ children }: { children: ReactNode }) => <span className="p-json__n">{children}</span>;
const JSON_LINES: [number, ReactNode][] = [
  [0, "{"],
  [1, <><K>&quot;exam_id&quot;</K>: <V>&quot;demo_7f3a&quot;</V>,</>],
  [1, <><K>&quot;child&quot;</K>: {"{ "}<K>&quot;age_years&quot;</K>: <N>4</N>{" }"},</>],
  [1, <><K>&quot;vitals&quot;</K>: {"{"}</>],
  [2, <><K>&quot;heart_rate_bpm&quot;</K>: <N>{DEMO.heartRate}</N>,</>],
  [2, <><K>&quot;breathing_rate_per_min&quot;</K>: <N>{DEMO.breathingRate}</N></>],
  [1, "},"],
  [1, <><K>&quot;cough&quot;</K>: {"{ "}<K>&quot;quality&quot;</K>: <V>&quot;ok&quot;</V>{" }"},</>],
  [1, <><K>&quot;throat&quot;</K>: {"{ "}<K>&quot;quality&quot;</K>: <V>&quot;ok&quot;</V>{" }"},</>],
  [1, <><K>&quot;symptoms&quot;</K>: [<V>&quot;fever&quot;</V>, <V>&quot;sore_throat&quot;</V>]</>],
  [0, "}"],
];

export function ApiVisual({ m, label }: { m: Mock; label: string }) {
  return (
    <div className="p-visual p-visual--api" role="img" aria-label={label}>
      <Frame className="p-json" title="POST /v1/exams" tag={<span className="p-tag">{m.json}</span>}>
        <pre className="p-json__code">
          {JSON_LINES.map(([indent, line], i) => (
            <span key={i} className="p-json__line" style={{ ["--l" as string]: i, paddingLeft: `${indent * 2}ch` }}>
              {line}
            </span>
          ))}
        </pre>
      </Frame>
      <ThroatCapturePhone className="p-visual__phone" />
    </div>
  );
}

/* ---------------- How it works: Trigger → Capture → Analyze → Deliver ---------------- */

export function FlowDiagram({
  label,
  steps,
  icons,
}: {
  label: string;
  steps: { title: string; body: string }[];
  icons: ComponentType<SVGProps<SVGSVGElement>>[];
}) {
  return (
    <ol className="p-flow" aria-label={label} style={{ ["--n" as string]: steps.length }}>
      {steps.map((s, i) => {
        const Icon = icons[i];
        return (
          <li key={s.title} className="p-flow__step rv" style={{ ["--i" as string]: i }}>
            <span className="p-flow__node" aria-hidden="true">
              <Icon />
              <span className="p-flow__num">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <h3 className="h3">{s.title}</h3>
            <p>{s.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
