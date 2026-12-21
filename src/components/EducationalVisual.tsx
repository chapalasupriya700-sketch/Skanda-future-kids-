import { useState } from 'react';
import { Volume2, Play, RotateCcw, ArrowRight, CornerUpLeft, CornerUpRight, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';
import type { VisualKind, BilingualText, LanguageMode } from '../data/types.ts';
import { ACADEMY_IMAGES } from '../data/academies.ts';
import { SafeImage } from './SafeImage.tsx';
import {
  GeometryAnglesLab,
  HindiVarnamalaBoard,
  HumanBodyInteractive,
  IndiaDirectionsCompass,
  PhotosynthesisDiagram,
} from './InteractiveSubjectDiagrams.tsx';

interface EducationalVisualProps {
  kind: VisualKind;
  caption: BilingualText;
  labels?: string[];
  scaleCm?: number;
  language: LanguageMode;
  compact?: boolean;
}

function speakHint(text: string) {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    }
  } catch {
    // Gracefully skip speech synthesis if unavailable
  }
}

export function EducationalVisual({
  kind,
  caption,
  labels,
  scaleCm,
  language,
  compact = false,
}: EducationalVisualProps) {
  return (
    <figure className="rounded-xl border border-slate-200 bg-white overflow-hidden print-avoid-break">
      <div className={compact ? 'p-3' : 'p-4 md:p-6'}>
        <VisualStage kind={kind} labels={labels} scaleCm={scaleCm} />
      </div>
      <figcaption className="px-4 py-3 bg-slate-50 border-t border-slate-200 text-xs sm:text-sm text-slate-600">
        {language !== 'telugu' && <p className="font-medium text-slate-700">{caption.en}</p>}
        {language !== 'english' && (
          <p className={`font-telugu text-slate-600 ${language === 'both' ? 'mt-0.5' : 'font-medium text-slate-700'}`}>
            {caption.te}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

function VisualStage({
  kind,
  labels,
  scaleCm,
}: {
  kind: VisualKind;
  labels?: string[];
  scaleCm?: number;
}) {
  switch (kind) {
    case 'image-plant':
      return (
        <div className="space-y-3">
          <SafeImage
            src={ACADEMY_IMAGES.plant}
            alt="Scientific botanical cross-section of a flowering plant showing roots, stem, leaves, flower, and fruit."
            className="w-full max-h-[380px] object-contain bg-white rounded-lg"
            fallbackTitle="Plant Parts Cross-Section"
          />
          {labels && labels.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-medium text-slate-700 pt-2 border-t border-slate-100">
              {labels.map((l, i) => (
                <span key={l}>
                  <span className="font-mono text-sky-700 mr-1">{i + 1}.</span>
                  {l}
                </span>
              ))}
            </div>
          )}
        </div>
      );
    case 'image-solar':
      return (
        <div className="space-y-3">
          <SafeImage
            src={ACADEMY_IMAGES.solar}
            alt="Solar system planets orbiting the Sun in sequence from Mercury to Neptune."
            className="w-full max-h-[360px] object-cover rounded-lg bg-slate-900"
            fallbackTitle="Solar System Order"
          />
          {labels && labels.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs font-medium text-slate-700 pt-2 border-t border-slate-100">
              {labels.map((l, i) => (
                <span key={l}>
                  <span className="font-mono text-indigo-700 mr-1">{i}.</span>
                  {l}
                </span>
              ))}
            </div>
          )}
        </div>
      );
    case 'image-human-body':
    case 'image-water-cycle':
    case 'image-drone':
    case 'image-robotics-sensors':
    case 'image-ohms-circuit':
    case 'image-nutrition':
    case 'image-tailoring':
    case 'image-welding':
    case 'image-geography':
    case 'image-geometry':
    case 'image-coding':
    case 'image-light-prism':
    case 'image-languages': {
      const imageMap: Record<string, { src: string; alt: string; bg?: string; fit?: string }> = {
        'image-human-body': {
          src: ACADEMY_IMAGES.humanBody,
          alt: 'Clean scientific diagram of major human body organs including brain, lungs, heart, liver, stomach, intestines, and kidneys.',
          bg: 'bg-white',
          fit: 'object-contain',
        },
        'image-water-cycle': {
          src: ACADEMY_IMAGES.waterCycle,
          alt: 'Natural water cycle diagram showing evaporation from ocean, cloud condensation, mountain rainfall, and river runoff.',
        },
        'image-drone': {
          src: ACADEMY_IMAGES.drone,
          alt: 'Cutaway educational diagram of a quadcopter drone showing frame, motors, flight controller, battery, and camera gimbal.',
        },
        'image-robotics-sensors': {
          src: ACADEMY_IMAGES.roboticsSensors,
          alt: 'STEM wheeled robot showing ultrasonic sensors, microcontroller board, battery pack, DC gear motors, and servo gripper.',
        },
        'image-ohms-circuit': {
          src: ACADEMY_IMAGES.ohmsCircuit,
          alt: 'Low-voltage circuit board with AA battery pack, toggle switch, resistor, glowing green LED, and brass DC lamp.',
        },
        'image-nutrition': {
          src: ACADEMY_IMAGES.nutritionPlate,
          alt: 'Balanced healthy Indian meal plate with millets, rice, dal lentils, leafy greens, vegetables, curd, and fresh fruit.',
        },
        'image-tailoring': {
          src: ACADEMY_IMAGES.tailoringTools,
          alt: 'Tailoring flat-lay with cotton fabric, yellow measuring tape, shirt paper pattern, fabric shears, chalk, and thread spools.',
        },
        'image-welding': {
          src: ACADEMY_IMAGES.weldingSafety,
          alt: 'Safe welding PPE kit with helmet, leather gloves, apron, safety goggles, and steel butt and T-joint sample blocks.',
        },
        'image-geography': {
          src: ACADEMY_IMAGES.geographyEarth,
          alt: 'Physical classroom globe turned toward India with brass compass, magnifying glass, and open atlas.',
        },
        'image-geometry': {
          src: ACADEMY_IMAGES.geometryMath,
          alt: 'Colorful wooden 3D geometric solids, fraction circle slices, protractor, set-square, and compass on grid notebook.',
        },
        'image-coding': {
          src: ACADEMY_IMAGES.codingLaptop,
          alt: 'Visual block coding laptop beside wooden algorithm tiles and a drawn flowchart notebook.',
        },
        'image-light-prism': {
          src: ACADEMY_IMAGES.lightPrism,
          alt: 'Triangular optical glass prism dispersing white light into a rainbow spectrum next to a convex lens.',
        },
        'image-languages': {
          src: ACADEMY_IMAGES.booksLanguages,
          alt: 'Illustrated storybooks, wooden blocks, fountain pen, and open lined notebook on wooden study desk.',
        },
      };
      const item = imageMap[kind];
      return (
        <div className="space-y-3">
          <SafeImage
            src={item.src}
            alt={item.alt}
            className={`w-full max-h-[400px] ${item.fit || 'object-cover'} rounded-lg ${item.bg || 'bg-slate-100'}`}
            fallbackTitle={item.alt}
          />
          {labels && labels.length > 0 && (
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-medium text-slate-700 pt-2 border-t border-slate-100">
              {labels.map((l, i) => (
                <span key={l}>
                  <span className="font-mono text-sky-700 mr-1">{i + 1}.</span>
                  {l}
                </span>
              ))}
            </div>
          )}
        </div>
      );
    }
    case 'image-school':
    case 'image-robotics':
    case 'image-vocational':
    case 'image-montessori': {
      const mapKey = kind.replace('image-', '');
      return (
        <SafeImage
          src={ACADEMY_IMAGES[mapKey] || ACADEMY_IMAGES.school}
          alt="Educational visual illustration"
          className="w-full max-h-[340px] object-cover rounded-lg"
        />
      );
    }
    case 'svg-telugu-vowels':
      return <TeluguVowelsBoard />;
    case 'svg-place-value':
      return <PlaceValueLab />;
    case 'svg-fractions':
      return <FractionBarsLab />;
    case 'svg-water-cycle':
      return <WaterCycleDiagram />;
    case 'svg-computer-parts':
      return <ComputerPartsDiagram />;
    case 'svg-grammar-tree':
      return <GrammarTreeDiagram />;
    case 'svg-robot-anatomy':
      return <RobotSensorSim />;
    case 'svg-drone-sim':
      return <DroneLiftSim />;
    case 'svg-circuit-sim':
      return <CircuitLabSim />;
    case 'svg-ai-patterns':
      return <AIPatternDemo />;
    case 'svg-coding-flow':
      return <CodingGridSim />;
    case 'svg-engineering-bridges':
      return <BridgeTrussDemo />;
    case 'svg-tailoring-shirt-pattern':
      return <ShirtPatternSheet scaleCm={scaleCm ?? 10} />;
    case 'svg-tailoring-collar-sleeve':
      return <CollarSleeveChart />;
    case 'svg-welding-joints':
      return <WeldingJointsChart />;
    case 'svg-nutrition-plate':
      return <NutritionPlateDiagram />;
    case 'svg-baking-science':
      return <BakingScienceDiagram />;
    case 'svg-montessori-counting':
      return <MontessoriCountingRods />;
    case 'svg-montessori-shapes':
      return <MontessoriShapesBoard />;
    case 'svg-montessori-alphabet':
      return <MontessoriAlphabetCards />;
    case 'svg-montessori-seasons':
      return <MontessoriSeasonsWheel />;
    case 'svg-montessori-pouring':
      return <MontessoriPouringDiagram />;
    case 'svg-human-body':
      return <HumanBodyInteractive />;
    case 'svg-india-directions':
      return <IndiaDirectionsCompass />;
    case 'svg-hindi-varnamala':
      return <HindiVarnamalaBoard />;
    case 'svg-geometry-angles':
      return <GeometryAnglesLab />;
    case 'svg-photosynthesis':
      return <PhotosynthesisDiagram />;
    default:
      return <NutritionPlateDiagram />;
  }
}

function TeluguVowelsBoard() {
  const vowels = [
    { ch: 'అ', type: 'Short · 1 clap', teType: 'హ్రస్వం (1 మాత్ర)', word: 'అమ్మ', en: 'Amma (Mother)', tone: 'a' },
    { ch: 'ఆ', type: 'Long · 2 claps', teType: 'దీర్ఘం (2 మాత్రలు)', word: 'ఆవు', en: 'Aavu (Cow)', tone: 'aa' },
    { ch: 'ఇ', type: 'Short · 1 clap', teType: 'హ్రస్వం (1 మాత్ర)', word: 'ఇల్లు', en: 'Illu (House)', tone: 'i' },
    { ch: 'ఈ', type: 'Long · 2 claps', teType: 'దీర్ఘం (2 మాత్రలు)', word: 'ఈక', en: 'Eeka (Feather)', tone: 'ee' },
    { ch: 'ఉ', type: 'Short · 1 clap', teType: 'హ్రస్వం (1 మాత్ర)', word: 'ఉడుత', en: 'Udutha (Squirrel)', tone: 'u' },
    { ch: 'ఊ', type: 'Long · 2 claps', teType: 'దీర్ఘం (2 మాత్రలు)', word: 'ఊయల', en: 'Ooyala (Swing)', tone: 'oo' },
  ];
  const [selected, setSelected] = useState(vowels[0]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {vowels.map((v) => {
          const active = v.ch === selected.ch;
          return (
            <button
              key={v.ch}
              type="button"
              onClick={() => {
                setSelected(v);
                speakHint(`${v.tone}. ${v.en}`);
              }}
              className={`rounded-lg border p-3 text-center transition-colors ${
                active
                  ? 'border-sky-600 bg-sky-50 text-sky-900'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
              }`}
            >
              <div className="text-3xl font-telugu font-bold">{v.ch}</div>
              <div className="text-xs text-slate-500 mt-1">{v.type.split(' · ')[0]}</div>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-slate-50 border border-slate-200 p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg bg-white border border-sky-200 flex items-center justify-center text-4xl font-telugu font-bold text-sky-700">
            {selected.ch}
          </div>
          <div>
            <div className="text-lg font-telugu font-semibold text-slate-900">{selected.word}</div>
            <div className="text-sm text-slate-600">
              {selected.en} · {selected.type}
            </div>
            <div className="text-xs font-telugu text-slate-500">{selected.teType}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => speakHint(`${selected.tone}. ${selected.en}`)}
          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 no-print whitespace-nowrap shrink-0"
        >
          <Volume2 className="w-4 h-4" /> Hear Cue
        </button>
      </div>
    </div>
  );
}

function PlaceValueLab() {
  const [tens, setTens] = useState(1);
  const [ones, setOnes] = useState(4);
  const total = tens * 10 + ones;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-6">
          <label className="text-xs font-medium text-slate-700 space-y-1">
            <span className="block">Tens Bundles (పదులు): <strong className="font-mono tabular-nums text-sky-700">{tens}</strong></span>
            <input type="range" min={0} max={2} value={tens} onChange={(e) => setTens(Number(e.target.value))} className="w-32 accent-sky-600" />
          </label>
          <label className="text-xs font-medium text-slate-700 space-y-1">
            <span className="block">Loose Ones (ఒకట్లు): <strong className="font-mono tabular-nums text-emerald-700">{ones}</strong></span>
            <input type="range" min={0} max={9} value={ones} onChange={(e) => setOnes(Number(e.target.value))} className="w-32 accent-emerald-600" />
          </label>
        </div>
        <div className="font-mono tabular-nums text-2xl font-bold text-slate-900">
          {tens * 10} + {ones} = <span className="text-sky-700">{total}</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">Tens Bundles (10 sticks each)</p>
          <div className="flex flex-wrap gap-3 min-h-[72px] items-center">
            {tens === 0 && <span className="text-xs text-slate-400">0 bundles</span>}
            {Array.from({ length: tens }).map((_, bi) => (
              <div key={bi} className="flex gap-0.5 p-2 rounded-lg bg-sky-50 border border-sky-200">
                {Array.from({ length: 10 }).map((__, si) => (
                  <div key={si} className="w-2 h-12 rounded-sm bg-sky-600" />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">Single Ones (loose cubes)</p>
          <div className="flex flex-wrap gap-2 min-h-[72px] items-center">
            {ones === 0 && <span className="text-xs text-slate-400">0 ones</span>}
            {Array.from({ length: ones }).map((_, oi) => (
              <div key={oi} className="w-6 h-6 rounded bg-emerald-600 text-white text-[10px] font-mono flex items-center justify-center">
                {oi + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FractionBarsLab() {
  const rows = [
    { label: '1/2', num: 1, den: 2, color: 'bg-sky-600' },
    { label: '2/4', num: 2, den: 4, color: 'bg-indigo-600' },
    { label: '3/6', num: 3, den: 6, color: 'bg-emerald-600' },
    { label: '4/8', num: 4, den: 8, color: 'bg-amber-600' },
  ];
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-3">
          <span className="w-12 font-mono tabular-nums text-sm font-semibold text-slate-800">{r.label}</span>
          <div className="flex-1 grid gap-1" style={{ gridTemplateColumns: `repeat(${r.den}, minmax(0, 1fr))` }}>
            {Array.from({ length: r.den }).map((_, idx) => (
              <div
                key={idx}
                className={`h-9 rounded border transition-colors ${
                  idx < r.num ? `${r.color} border-transparent text-white` : 'bg-slate-100 border-slate-200 text-slate-400'
                } flex items-center justify-center text-xs font-mono`}
              >
                1/{r.den}
              </div>
            ))}
          </div>
        </div>
      ))}
      <p className="text-xs text-center text-slate-600 pt-1">
        Every shaded bar ends at the exact center line — proving <strong>1/2 = 2/4 = 3/6 = 4/8</strong>!
      </p>
    </div>
  );
}

function WaterCycleDiagram() {
  const stages = [
    { id: 'evap', title: '1. Evaporation', te: 'బాష్పీభవనం', desc: 'Sun warms lake and ocean water, turning liquid into rising invisible vapor.' },
    { id: 'cond', title: '2. Condensation', te: 'ద్రవీభవనం', desc: 'Water vapor cools high in the sky, forming fluffy visible cloud droplets.' },
    { id: 'prec', title: '3. Precipitation', te: 'వర్షపాతం', desc: 'Heavy droplets fall back down as rain, hail, or gentle snow.' },
    { id: 'coll', title: '4. Collection', te: 'నీటి సేకరణ', desc: 'Streams and rivers carry rain water back into lakes, soil, and oceans.' },
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 640 240" className="w-full h-auto rounded-lg bg-sky-50 border border-sky-100">
        <circle cx="545" cy="52" r="30" fill="#f59e0b" />
        <text x="545" y="56" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">SUN</text>
        <path d="M0 190 Q180 175 340 190 T640 185 L640 240 L0 240 Z" fill="#0284c7" />
        <path d="M0 195 L160 115 L250 195 Z" fill="#475569" />
        <path d="M120 195 L230 130 L320 195 Z" fill="#64748b" />
        <g onClick={() => setActive(1)} style={{ cursor: 'pointer' }}>
          <ellipse cx="320" cy="58" rx="68" ry="26" fill={active === 1 ? '#0ea5e9' : '#ffffff'} stroke="#0284c7" strokeWidth="2" />
          <text x="320" y="62" textAnchor="middle" fill={active === 1 ? '#ffffff' : '#0f172a'} fontSize="12" fontWeight="600">2. Condensation</text>
        </g>
        <g onClick={() => setActive(0)} style={{ cursor: 'pointer' }}>
          <path d="M475 170 Q480 125 415 80" fill="none" stroke="#ea580c" strokeWidth="3" strokeDasharray="6 4" />
          <rect x="420" y="112" width="132" height="28" rx="6" fill={active === 0 ? '#ea580c' : '#ffffff'} stroke="#ea580c" strokeWidth="1.5" />
          <text x="486" y="130" textAnchor="middle" fill={active === 0 ? '#ffffff' : '#9a3412'} fontSize="12" fontWeight="600">1. Evaporation ↑</text>
        </g>
        <g onClick={() => setActive(2)} style={{ cursor: 'pointer' }}>
          <line x1="205" y1="82" x2="195" y2="122" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="4 4" />
          <line x1="235" y1="82" x2="225" y2="122" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="4 4" />
          <rect x="52" y="52" width="138" height="28" rx="6" fill={active === 2 ? '#0369a1' : '#ffffff'} stroke="#0369a1" strokeWidth="1.5" />
          <text x="121" y="70" textAnchor="middle" fill={active === 2 ? '#ffffff' : '#075985'} fontSize="12" fontWeight="600">3. Precipitation ↓</text>
        </g>
        <g onClick={() => setActive(3)} style={{ cursor: 'pointer' }}>
          <rect x="260" y="200" width="150" height="28" rx="6" fill={active === 3 ? '#0f172a' : '#ffffff'} stroke="#0f172a" strokeWidth="1" />
          <text x="335" y="218" textAnchor="middle" fill={active === 3 ? '#ffffff' : '#0f172a'} fontSize="12" fontWeight="600">4. Collection →</text>
        </g>
      </svg>
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-sm font-semibold text-slate-900">{stages[active].title}</span>
          <span className="mx-2 text-slate-300">·</span>
          <span className="text-sm font-telugu text-sky-700">{stages[active].te}</span>
          <p className="text-xs text-slate-600 mt-1">{stages[active].desc}</p>
        </div>
        <div className="flex gap-1 no-print">
          {stages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              className={`w-7 h-7 rounded text-xs font-mono ${i === active ? 'bg-sky-700 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ComputerPartsDiagram() {
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto rounded-lg bg-slate-50 border border-slate-200">
      {/* Monitor */}
      <rect x="190" y="28" width="200" height="120" rx="8" fill="#1e293b" />
      <rect x="200" y="38" width="180" height="100" rx="4" fill="#e0f2fe" />
      <text x="290" y="92" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="700">Monitor (Screen)</text>
      <rect x="275" y="148" width="30" height="20" fill="#64748b" />
      <rect x="245" y="168" width="90" height="8" rx="3" fill="#334155" />
      {/* CPU Tower */}
      <rect x="430" y="34" width="90" height="142" rx="8" fill="#334155" />
      <rect x="444" y="50" width="62" height="16" rx="2" fill="#94a3b8" />
      <circle cx="475" cy="116" r="14" fill="#0284c7" />
      <text x="475" y="120" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">CPU</text>
      <text x="475" y="198" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">CPU (Brain)</text>
      {/* Speakers */}
      <rect x="108" y="88" width="52" height="88" rx="6" fill="#475569" />
      <circle cx="134" cy="118" r="12" fill="#cbd5e1" />
      <circle cx="134" cy="150" r="15" fill="#cbd5e1" />
      <text x="134" y="198" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">Speakers</text>
      {/* Keyboard */}
      <rect x="190" y="186" width="160" height="28" rx="4" fill="#e2e8f0" stroke="#64748b" />
      <text x="270" y="204" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="600">Keyboard (Typing Input)</text>
      {/* Mouse */}
      <rect x="368" y="184" width="38" height="32" rx="14" fill="#e2e8f0" stroke="#64748b" />
      <line x1="387" y1="184" x2="387" y2="198" stroke="#64748b" />
      <text x="387" y="226" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="600">Mouse</text>
    </svg>
  );
}

function GrammarTreeDiagram() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="rounded-lg border border-sky-200 bg-sky-50 p-4 space-y-2">
        <div className="text-sm font-semibold text-sky-900">Nouns (నామవాచకాలు) — Names</div>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
          <div className="bg-white rounded p-2 border border-sky-100"><strong>Person:</strong> Teacher, Meera</div>
          <div className="bg-white rounded p-2 border border-sky-100"><strong>Place:</strong> School, Park</div>
          <div className="bg-white rounded p-2 border border-sky-100"><strong>Animal:</strong> Parrot, Cow</div>
          <div className="bg-white rounded p-2 border border-sky-100"><strong>Thing:</strong> Book, Bicycle</div>
        </div>
      </div>
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 space-y-2">
        <div className="text-sm font-semibold text-emerald-900">Verbs (క్రియలు) — Actions</div>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
          <div className="bg-white rounded p-2 border border-emerald-100"><strong>Move:</strong> Run, Jump, Swim</div>
          <div className="bg-white rounded p-2 border border-emerald-100"><strong>Learn:</strong> Read, Write</div>
          <div className="bg-white rounded p-2 border border-emerald-100"><strong>Create:</strong> Draw, Sing</div>
          <div className="bg-white rounded p-2 border border-emerald-100"><strong>Care:</strong> Share, Help</div>
        </div>
      </div>
    </div>
  );
}

function RobotSensorSim() {
  const [distance, setDistance] = useState(28);
  const blocked = distance <= 15;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="text-xs font-medium text-slate-700 space-y-1">
          <span className="block">Obstacle Distance: <strong className="font-mono tabular-nums">{distance} cm</strong></span>
          <input type="range" min={5} max={45} value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="w-48 accent-indigo-600" />
        </label>
        <div className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg border ${
          blocked ? 'bg-amber-50 text-amber-900 border-amber-300' : 'bg-emerald-50 text-emerald-900 border-emerald-300'
        }`}>
          {blocked ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          {blocked ? 'STOP & TURN RIGHT' : 'CLEAR — DRIVE FORWARD'}
        </div>
      </div>

      <svg viewBox="0 0 640 160" className="w-full h-auto rounded-lg bg-slate-50 border border-slate-200">
        {/* Sense -> Think -> Act boxes */}
        <rect x="24" y="42" width="140" height="72" rx="8" fill="#eef2ff" stroke="#4338ca" strokeWidth="1.5" />
        <text x="94" y="70" textAnchor="middle" fill="#312e81" fontSize="12" fontWeight="700">1. SENSE</text>
        <text x="94" y="92" textAnchor="middle" fill="#4338ca" fontSize="11">Ultrasonic: {distance} cm</text>

        <line x1="164" y1="78" x2="210" y2="78" stroke="#64748b" strokeWidth="2" />
        <rect x="210" y="42" width="180" height="72" rx="8" fill={blocked ? '#fef3c7' : '#ecfdf5'} stroke={blocked ? '#b45309' : '#047857'} strokeWidth="1.5" />
        <text x="300" y="70" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">2. THINK (Controller)</text>
        <text x="300" y="92" textAnchor="middle" fill="#334155" fontSize="11">IF dist ≤ 15 cm → Turn</text>

        <line x1="390" y1="78" x2="436" y2="78" stroke="#64748b" strokeWidth="2" />
        <rect x="436" y="42" width="176" height="72" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <text x="524" y="70" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">3. ACT (Motors)</text>
        <text x="524" y="92" textAnchor="middle" fill={blocked ? '#b45309' : '#047857'} fontSize="11" fontWeight="600">
          {blocked ? 'Right Wheel Reverse' : 'Both Wheels Forward'}
        </text>
      </svg>
    </div>
  );
}

function DroneLiftSim() {
  const [throttle, setThrottle] = useState(50);
  const state = throttle > 56 ? 'CLIMBING (Lift > Gravity)' : throttle < 44 ? 'DESCENDING (Lift < Gravity)' : 'HOVERING (Lift = Gravity)';
  const yPos = 140 - Math.round((throttle / 100) * 95);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="text-xs font-medium text-slate-700 space-y-1">
          <span className="block">Virtual Rotor Throttle: <strong className="font-mono tabular-nums">{throttle}%</strong></span>
          <input type="range" min={10} max={95} value={throttle} onChange={(e) => setThrottle(Number(e.target.value))} className="w-48 accent-indigo-600" />
        </label>
        <span className="text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-lg">
          {state}
        </span>
      </div>
      <svg viewBox="0 0 640 190" className="w-full h-auto rounded-lg bg-slate-50 border border-slate-200">
        <line x1="20" y1="168" x2="620" y2="168" stroke="#cbd5e1" strokeWidth="2" />
        <text x="32" y="182" fill="#64748b" fontSize="10">Safe Ground Mat (Simulator Only)</text>
        <g transform={`translate(250, ${yPos})`}>
          <line x1="10" y1="10" x2="130" y2="10" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <rect x="44" y="0" width="52" height="22" rx="6" fill="#4338ca" />
          <rect x="-8" y="0" width="38" height="4" rx="2" fill="#0ea5e9" />
          <rect x="110" y="0" width="38" height="4" rx="2" fill="#0ea5e9" />
          {/* Force arrows */}
          <line x1="70" y1="-4" x2="70" y2={-10 - throttle / 4} stroke="#059669" strokeWidth="3" />
          <text x="80" y="-14" fill="#047857" fontSize="10" fontWeight="600">Lift ↑</text>
          <line x1="70" y1="24" x2="70" y2="48" stroke="#dc2626" strokeWidth="3" />
          <text x="80" y="42" fill="#b91c1c" fontSize="10" fontWeight="600">Gravity ↓</text>
        </g>
      </svg>
    </div>
  );
}

function CircuitLabSim() {
  const [switchOn, setSwitchOn] = useState(true);
  const [mode, setMode] = useState<'series' | 'parallel'>('parallel');
  const [bulb1Fault, setBulb1Fault] = useState(false);

  const b1Lit = switchOn && !bulb1Fault;
  const b2Lit = mode === 'parallel' ? switchOn : switchOn && !bulb1Fault;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 no-print">
        <button
          type="button"
          onClick={() => setSwitchOn(!switchOn)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 ${switchOn ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-slate-700 border-slate-300'}`}
        >
          Switch: {switchOn ? 'ON (Closed)' : 'OFF (Open)'}
        </button>
        <button
          type="button"
          onClick={() => setMode(mode === 'series' ? 'parallel' : 'series')}
          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-900 whitespace-nowrap shrink-0"
        >
          Mode: {mode === 'series' ? 'Series (1 Path)' : 'Parallel (2 Paths)'}
        </button>
        <button
          type="button"
          onClick={() => setBulb1Fault(!bulb1Fault)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 ${bulb1Fault ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-700 border-slate-300'}`}
        >
          {bulb1Fault ? 'Repair Bulb 1' : 'Test Bulb 1 Disconnect'}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-4 items-center rounded-lg border border-slate-200 bg-slate-50 p-5 text-center">
        <div className="rounded-lg bg-white border border-slate-200 p-3">
          <div className="text-xs font-semibold text-slate-500">Battery (3V Safe)</div>
          <div className="font-mono text-lg font-bold text-slate-900 mt-1">⊕  ⊖</div>
          <div className="text-[11px] text-slate-500 mt-1">{switchOn ? 'Current flowing' : 'Circuit open'}</div>
        </div>
        <div className={`rounded-lg border p-3 ${b1Lit ? 'bg-amber-50 border-amber-400' : 'bg-white border-slate-200'}`}>
          <Lightbulb className={`w-8 h-8 mx-auto ${b1Lit ? 'text-amber-500 fill-amber-300' : 'text-slate-300'}`} />
          <div className="text-xs font-semibold text-slate-800 mt-1">Bulb 1</div>
          <div className="text-[11px] text-slate-500">{bulb1Fault ? 'Disconnected' : b1Lit ? 'Glowing' : 'Off'}</div>
        </div>
        <div className={`rounded-lg border p-3 ${b2Lit ? 'bg-amber-50 border-amber-400' : 'bg-white border-slate-200'}`}>
          <Lightbulb className={`w-8 h-8 mx-auto ${b2Lit ? 'text-amber-500 fill-amber-300' : 'text-slate-300'}`} />
          <div className="text-xs font-semibold text-slate-800 mt-1">Bulb 2</div>
          <div className="text-[11px] text-slate-500">{b2Lit ? 'Glowing' : 'Off'}</div>
        </div>
      </div>
      <p className="text-xs text-slate-600">
        {mode === 'series'
          ? 'Series mode shares one wire loop — disconnecting Bulb 1 turns off Bulb 2 as well.'
          : 'Parallel mode gives each bulb its own wire branch — Bulb 2 stays bright even if Bulb 1 disconnects!'}
      </p>
    </div>
  );
}

function AIPatternDemo() {
  const [color, setColor] = useState<'red' | 'yellow' | 'green'>('yellow');
  const [shape, setShape] = useState<'round' | 'curved'>('curved');
  const prediction =
    shape === 'curved' && color === 'yellow'
      ? { label: 'Banana (అరటిపండు)', conf: '96%', note: 'Curved + yellow closely matches banana examples.' }
      : color === 'red' && shape === 'round'
      ? { label: 'Apple / Tomato', conf: '82%', note: 'Notice how similar features need MORE examples to separate!' }
      : color === 'green' && shape === 'round'
      ? { label: 'Guava / Green Apple', conf: '78%', note: 'Size and leaf texture help AI distinguish better.' }
      : { label: 'Uncertain — Needs More Data', conf: '41%', note: 'Unusual feature combos teach us why diverse training data is vital.' };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        <div className="space-y-1">
          <span className="text-xs font-medium text-slate-500">Pick Color Feature</span>
          <div className="flex gap-1.5">
            {(['red', 'yellow', 'green'] as const).map((c) => (
              <button key={c} type="button" onClick={() => setColor(c)} className={`px-3 py-1.5 text-xs rounded-lg border capitalize ${color === c ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-white border-slate-200 text-slate-700'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-1">
          <span className="text-xs font-medium text-slate-500">Pick Shape Feature</span>
          <div className="flex gap-1.5">
            {(['round', 'curved'] as const).map((s) => (
              <button key={s} type="button" onClick={() => setShape(s)} className={`px-3 py-1.5 text-xs rounded-lg border capitalize ${shape === s ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-white border-slate-200 text-slate-700'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="rounded-lg bg-indigo-50 border border-indigo-200 p-4 flex flex-wrap justify-between items-center gap-3">
        <div>
          <div className="text-xs text-indigo-700 font-medium">Simulated Pattern Prediction</div>
          <div className="text-base font-bold text-slate-900">{prediction.label}</div>
          <div className="text-xs text-slate-600 mt-0.5">{prediction.note}</div>
        </div>
        <div className="font-mono tabular-nums text-lg font-bold text-indigo-800">{prediction.conf}</div>
      </div>
    </div>
  );
}

function CodingGridSim() {
  const [commands, setCommands] = useState<string[]>(['FWD', 'FWD']);
  const [pos, setPos] = useState({ x: 0, y: 0, dir: 0 }); // dir: 0=E,1=S,2=W,3=N
  const [status, setStatus] = useState('Add blocks to reach the Star at (3, 1)');
  const target = { x: 3, y: 1 };

  const runProgram = () => {
    let x = 0;
    let y = 0;
    let dir = 0;
    for (const cmd of commands) {
      if (cmd === 'LEFT') dir = (dir + 3) % 4;
      else if (cmd === 'RIGHT') dir = (dir + 1) % 4;
      else if (cmd === 'FWD') {
        if (dir === 0 && x < 3) x += 1;
        else if (dir === 1 && y < 2) y += 1;
        else if (dir === 2 && x > 0) x -= 1;
        else if (dir === 3 && y > 0) y -= 1;
      }
    }
    setPos({ x, y, dir });
    setStatus(x === target.x && y === target.y ? 'Success! Your algorithm reached the Star!' : `Bot stopped at (${x}, ${y}). Debug & try again!`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-1.5 max-w-xs mx-auto">
        {[0, 1, 2].map((y) =>
          [0, 1, 2, 3].map((x) => {
            const isBot = pos.x === x && pos.y === y;
            const isTarget = target.x === x && target.y === y;
            return (
              <div key={`${x}-${y}`} className={`h-12 rounded-lg border flex items-center justify-center text-sm font-bold ${isBot ? 'bg-indigo-700 text-white border-indigo-700' : isTarget ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-white border-slate-200 text-slate-400'}`}>
                {isBot ? ['→', '↓', '←', '↑'][pos.dir] : isTarget ? '★' : `${x},${y}`}
              </div>
            );
          }),
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-2 no-print">
        <button type="button" onClick={() => setCommands([...commands, 'FWD'])} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-50"><ArrowRight className="w-3.5 h-3.5" /> Forward</button>
        <button type="button" onClick={() => setCommands([...commands, 'LEFT'])} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-50"><CornerUpLeft className="w-3.5 h-3.5" /> Left</button>
        <button type="button" onClick={() => setCommands([...commands, 'RIGHT'])} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-50"><CornerUpRight className="w-3.5 h-3.5" /> Right</button>
        <button type="button" onClick={runProgram} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-700 text-white hover:bg-indigo-800"><Play className="w-3.5 h-3.5" /> Run</button>
        <button type="button" onClick={() => { setCommands([]); setPos({ x: 0, y: 0, dir: 0 }); setStatus('Reset! Try FWD, FWD, FWD, RIGHT, FWD'); }} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-100 text-slate-700"><RotateCcw className="w-3.5 h-3.5" /> Reset</button>
      </div>
      <div className="text-center text-xs font-mono text-slate-600">
        Blocks ({commands.length}): {commands.join(' → ') || '(empty)'}
      </div>
      <div className="text-center text-xs font-medium text-indigo-800">{status}</div>
    </div>
  );
}

function BridgeTrussDemo() {
  const [pushed, setPushed] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex justify-end no-print">
        <button type="button" onClick={() => setPushed(!pushed)} className="px-3 py-1.5 text-xs font-medium rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-900">
          {pushed ? 'Release Load Force' : 'Apply Top Weight ↓'}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <svg viewBox="0 0 180 120" className="w-full h-28">
            <polygon points={pushed ? '55,34 145,34 130,104 40,104' : '45,28 135,28 135,104 45,104'} fill="none" stroke="#dc2626" strokeWidth="6" />
          </svg>
          <p className="text-xs font-semibold text-red-700">Square Frame — {pushed ? 'Wobbles sideways!' : 'No brace'}</p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
          <svg viewBox="0 0 180 120" className="w-full h-28">
            <rect x="45" y="28" width="90" height="76" fill="none" stroke="#047857" strokeWidth="6" />
            <line x1="45" y1="104" x2="135" y2="28" stroke="#047857" strokeWidth="5" />
          </svg>
          <p className="text-xs font-semibold text-emerald-800">Truss Triangle — {pushed ? 'Locks rigid & strong!' : 'Cross-braced'}</p>
        </div>
      </div>
    </div>
  );
}

function ShirtPatternSheet({ scaleCm }: { scaleCm: number }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 border-b border-slate-200 pb-2">
        <span className="font-semibold text-slate-800">Kids Basic Shirt Bodice Block (Scale Reference)</span>
        <span className="font-mono">Seam Allowance: 1.5 cm (Dashed)</span>
      </div>
      <svg viewBox="0 0 640 280" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        <defs>
          <pattern id="cmGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="280" fill="url(#cmGrid)" />
        {/* Front Bodice */}
        <path d="M60,50 Q95,78 130,50 L195,62 Q190,115 220,122 L220,248 L60,248 Z" fill="#fef3c7" fillOpacity="0.45" stroke="#b45309" strokeWidth="2.5" />
        <path d="M52,42 Q95,70 138,42 L203,54 Q198,108 228,114 L228,256 L52,256 Z" fill="none" stroke="#92400e" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="135" y="155" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="700">FRONT BODICE</text>
        <text x="135" y="173" textAnchor="middle" fill="#92400e" fontSize="10">Cut 1 on Fold ↑</text>
        <line x1="135" y1="186" x2="135" y2="232" stroke="#78350f" strokeWidth="1.5" />
        <text x="148" y="214" fill="#78350f" fontSize="9">Grainline</text>

        {/* Sleeve */}
        <path d="M310,120 Q390,42 470,120 L452,226 L328,226 Z" fill="#e0f2fe" fillOpacity="0.45" stroke="#0369a1" strokeWidth="2.5" />
        <path d="M300,116 Q390,32 480,116 L460,236 L320,236 Z" fill="none" stroke="#0369a1" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="390" y="148" textAnchor="middle" fill="#075985" fontSize="13" fontWeight="700">SLEEVE</text>
        <text x="390" y="166" textAnchor="middle" fill="#0369a1" fontSize="10">Cut 2 (Pair)</text>

        {/* Calibration Bar */}
        <rect x="498" y="210" width="120" height="46" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
        <line x1="510" y1="234" x2="606" y2="234" stroke="#0f172a" strokeWidth="2.5" />
        <line x1="510" y1="226" x2="510" y2="242" stroke="#0f172a" strokeWidth="2" />
        <line x1="606" y1="226" x2="606" y2="242" stroke="#0f172a" strokeWidth="2" />
        <text x="558" y="224" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700">{scaleCm} cm Scale Check</text>
        <text x="558" y="250" textAnchor="middle" fill="#64748b" fontSize="8">Verify 100% print scale</text>
      </svg>
    </div>
  );
}

function CollarSleeveChart() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center text-xs">
      {[
        { title: 'Shirt Collar', path: 'M20,40 L55,20 L90,40 L80,58 L55,44 L30,58 Z' },
        { title: 'Mandarin Collar', path: 'M25,46 L25,28 L85,28 L85,46 Z' },
        { title: 'Peter Pan Collar', path: 'M55,34 Q30,22 24,48 Q38,62 55,44 Q72,62 86,48 Q80,22 55,34 Z' },
        { title: 'Set-in Sleeve', path: 'M32,18 L78,18 L86,70 L24,70 Z' },
        { title: 'Raglan Sleeve', path: 'M42,16 L68,16 L88,68 L22,68 Z' },
        { title: 'Patch Pocket', path: 'M28,22 L82,22 L82,58 Q55,74 28,58 Z' },
      ].map((item) => (
        <div key={item.title} className="rounded-lg border border-amber-200 bg-amber-50/40 p-3">
          <svg viewBox="0 0 110 80" className="w-full h-16">
            <path d={item.path} fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
          </svg>
          <div className="font-semibold text-slate-800 mt-1">{item.title}</div>
        </div>
      ))}
    </div>
  );
}

function WeldingJointsChart() {
  const joints = [
    { name: 'Butt Joint', desc: 'Edge-to-edge flat plates', svg: <g><rect x="14" y="34" width="38" height="14" fill="#94a3b8" stroke="#0f172a" /><rect x="58" y="34" width="38" height="14" fill="#94a3b8" stroke="#0f172a" /><line x1="55" y1="30" x2="55" y2="52" stroke="#d97706" strokeWidth="4" /></g> },
    { name: 'Lap Joint', desc: 'Overlapping step plates', svg: <g><rect x="16" y="42" width="52" height="12" fill="#94a3b8" stroke="#0f172a" /><rect x="42" y="28" width="52" height="12" fill="#cbd5e1" stroke="#0f172a" /><circle cx="68" cy="40" r="4" fill="#d97706" /></g> },
    { name: 'Tee Joint', desc: 'Vertical T-intersection', svg: <g><rect x="16" y="50" width="78" height="12" fill="#94a3b8" stroke="#0f172a" /><rect x="49" y="14" width="12" height="36" fill="#cbd5e1" stroke="#0f172a" /><polygon points="49,50 41,50 49,42" fill="#d97706" /><polygon points="61,50 69,50 61,42" fill="#d97706" /></g> },
    { name: 'Corner Joint', desc: '90° L-corner frame', svg: <g><rect x="24" y="50" width="60" height="12" fill="#94a3b8" stroke="#0f172a" /><rect x="24" y="16" width="12" height="34" fill="#cbd5e1" stroke="#0f172a" /><polygon points="36,50 46,50 36,40" fill="#d97706" /></g> },
    { name: 'Edge Joint', desc: 'Parallel side edges', svg: <g><rect x="34" y="22" width="14" height="44" fill="#94a3b8" stroke="#0f172a" /><rect x="52" y="22" width="14" height="44" fill="#cbd5e1" stroke="#0f172a" /><rect x="46" y="18" width="8" height="6" fill="#d97706" /></g> },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {joints.map((j) => (
        <div key={j.name} className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-center">
          <svg viewBox="0 0 110 74" className="w-full h-16 bg-white rounded border border-slate-100">{j.svg}</svg>
          <div className="text-xs font-semibold text-slate-900 mt-2">{j.name}</div>
          <div className="text-[11px] text-slate-500">{j.desc}</div>
        </div>
      ))}
    </div>
  );
}

function NutritionPlateDiagram() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
      <svg viewBox="0 0 220 220" className="w-48 h-48 shrink-0">
        <circle cx="110" cy="110" r="102" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
        {/* Left half: Veg & Fruit */}
        <path d="M110,16 A94,94 0 0,0 110,204 Z" fill="#bbf7d0" stroke="#047857" strokeWidth="2" />
        <text x="64" y="106" textAnchor="middle" fill="#064e3b" fontSize="11" fontWeight="700">1/2 Veg &</text>
        <text x="64" y="122" textAnchor="middle" fill="#064e3b" fontSize="11" fontWeight="700">Fruits</text>
        {/* Top-right: Grains */}
        <path d="M110,16 A94,94 0 0,1 204,110 L110,110 Z" fill="#fef08a" stroke="#b45309" strokeWidth="2" />
        <text x="150" y="76" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="700">1/4 Whole</text>
        <text x="150" y="92" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="700">Grains</text>
        {/* Bottom-right: Protein */}
        <path d="M204,110 A94,94 0 0,1 110,204 L110,110 Z" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
        <text x="150" y="148" textAnchor="middle" fill="#7c2d12" fontSize="11" fontWeight="700">1/4 Pulses</text>
        <text x="150" y="164" textAnchor="middle" fill="#7c2d12" fontSize="11" fontWeight="700">& Dairy</text>
      </svg>
      <div className="space-y-2 text-sm text-slate-700 max-w-sm">
        <p><strong>1/2 Vegetables & Fruits:</strong> Vitamins, minerals, fiber, and bright rainbow colors.</p>
        <p><strong>1/4 Whole Grains & Millets:</strong> Rice, ragi, wheat, oats for steady brain energy.</p>
        <p><strong>1/4 Pulses & Proteins:</strong> Dal, sprouts, paneer, eggs for growing muscles.</p>
        <p className="text-xs text-sky-700 font-medium">+ Drink 6–8 glasses of clean water every day!</p>
      </div>
    </div>
  );
}

function BakingScienceDiagram() {
  return (
    <div className="grid sm:grid-cols-3 gap-3 items-center text-center">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <div className="text-sm font-bold text-amber-900">1. Mild Acid + Base</div>
        <div className="text-xs text-slate-600 mt-1">Curd / Lemon + Baking Soda</div>
      </div>
      <div className="rounded-lg border border-sky-200 bg-sky-50 p-4">
        <div className="text-sm font-bold text-sky-900">2. CO₂ Gas Bubbles</div>
        <div className="text-xs text-slate-600 mt-1">Safe air bubbles expand inside batter</div>
      </div>
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
        <div className="text-sm font-bold text-emerald-900">3. Fluffy Sponge!</div>
        <div className="text-xs text-slate-600 mt-1">Soft airy cake or fermented idli</div>
      </div>
    </div>
  );
}

function MontessoriCountingRods() {
  const [count, setCount] = useState(5);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 justify-center no-print">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => {
              setCount(n);
              speakHint(String(n));
            }}
            className={`w-10 h-10 rounded-lg font-mono text-sm font-bold border transition-colors ${
              count === n ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="flex justify-center">
        <div className="inline-flex border-2 border-slate-300 rounded overflow-hidden">
          {Array.from({ length: count }).map((_, i) => (
            <div
              key={i}
              className={`w-9 h-12 flex items-center justify-center text-white font-mono text-xs font-bold ${
                i % 2 === 0 ? 'bg-red-600' : 'bg-blue-700'
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
      <p className="text-center text-sm font-semibold text-slate-800">
        Count slowly left to right: <span className="font-mono text-emerald-700">{count}</span> segment{count > 1 ? 's' : ''}
      </p>
    </div>
  );
}

function MontessoriShapesBoard() {
  const [picked, setPicked] = useState('Circle');
  const shapes = [
    { name: 'Circle', te: 'వృత్తం', desc: 'Round with 0 corners — clock, plate, Sun!', color: '#dc2626', el: <circle cx="40" cy="40" r="28" fill="#dc2626" /> },
    { name: 'Square', te: 'చతురస్రం', desc: '4 equal sides & 4 corners — window, chess square!', color: '#2563eb', el: <rect x="14" y="14" width="52" height="52" fill="#2563eb" /> },
    { name: 'Triangle', te: 'త్రిభుజం', desc: '3 sides & 3 corners — samosa, mountain peak!', color: '#ca8a04', el: <polygon points="40,12 68,66 12,66" fill="#ca8a04" /> },
  ];
  const current = shapes.find((s) => s.name === picked) || shapes[0];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-3">
        {shapes.map((s) => (
          <button
            key={s.name}
            type="button"
            onClick={() => {
              setPicked(s.name);
              speakHint(`${s.name}. ${s.desc}`);
            }}
            className={`rounded-xl border p-3 text-center transition-colors ${picked === s.name ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200 bg-white'}`}
          >
            <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto">{s.el}</svg>
            <div className="text-xs font-semibold text-slate-900 mt-1">{s.name}</div>
          </button>
        ))}
      </div>
      <div className="text-center text-sm text-slate-700 bg-slate-50 rounded-lg p-3 border border-slate-200">
        <strong>{current.name}</strong> ({current.te}) — {current.desc}
      </div>
    </div>
  );
}

function MontessoriAlphabetCards() {
  const cards = [
    { letter: 'a', sound: '/a/', word: 'Apple', te: 'ఆపిల్' },
    { letter: 'b', sound: '/b/', word: 'Ball', te: 'బంతి' },
    { letter: 'c', sound: '/k/', word: 'Cat', te: 'పిల్లి' },
    { letter: 'm', sound: '/m/', word: 'Mango', te: 'మామిడి' },
    { letter: 's', sound: '/s/', word: 'Sun', te: 'సూర్యుడు' },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {cards.map((c) => (
        <button
          key={c.letter}
          type="button"
          onClick={() => speakHint(`${c.letter}. ${c.word}`)}
          className="rounded-lg border-2 border-dashed border-emerald-300 bg-white p-4 text-center hover:bg-emerald-50 transition-colors"
        >
          <div className="text-4xl font-display font-bold text-rose-600">{c.letter}</div>
          <div className="text-xs font-mono text-slate-500 mt-1">{c.sound}</div>
          <div className="text-xs font-semibold text-slate-800 mt-1">{c.word}</div>
          <div className="text-xs font-telugu text-emerald-800">{c.te}</div>
        </button>
      ))}
    </div>
  );
}

function MontessoriSeasonsWheel() {
  const seasons = [
    { name: 'Summer', te: 'వేసవికాలం', tip: 'Cotton clothes, sweet mangoes & plenty of water.' },
    { name: 'Monsoon', te: 'వర్షాకాలం', tip: 'Raindrops, umbrellas, green trees & rainbows.' },
    { name: 'Autumn', te: 'శరదృతువు', tip: 'Cool pleasant breeze & gentle golden leaves.' },
    { name: 'Winter', te: 'శీతాకాలం', tip: 'Cozy sweaters, warm soup & morning sunshine.' },
  ];
  const [idx, setIdx] = useState(0);
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {seasons.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border p-3 text-center ${i === idx ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white border-slate-200 text-slate-800'}`}
          >
            <div className="text-sm font-semibold">{s.name}</div>
            <div className={`text-xs font-telugu mt-0.5 ${i === idx ? 'text-emerald-100' : 'text-slate-500'}`}>{s.te}</div>
          </button>
        ))}
      </div>
      <div className="text-center text-sm bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-emerald-950">
        {seasons[idx].tip}
      </div>
    </div>
  );
}

function MontessoriPouringDiagram() {
  const steps = ['1. Carry tray with 2 hands', '2. Lift left pitcher slowly', '3. Tilt spout over right pitcher', '4. Tidy any stray grain with pride'];
  return (
    <div className="grid sm:grid-cols-4 gap-3 text-center">
      {steps.map((st) => (
        <div key={st} className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 text-xs font-semibold text-emerald-950">
          {st}
        </div>
      ))}
    </div>
  );
}
