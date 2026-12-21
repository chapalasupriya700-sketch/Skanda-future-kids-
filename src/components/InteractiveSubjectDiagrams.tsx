import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { ACADEMY_IMAGES } from '../data/academies.ts';
import { SafeImage } from './SafeImage.tsx';

function speakCue(text: string) {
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

export function HumanBodyInteractive() {
  const organs = [
    {
      id: 'brain',
      name: 'Brain',
      te: 'మెదడు',
      color: 'bg-violet-600',
      ring: 'border-violet-500 bg-violet-50 text-violet-950',
      jobEn: 'Control center of the body — thinks, remembers, feels, and directs every movement.',
      jobTe: 'శరీరానికి నియంత్రణ కేంద్రం — ఆలోచిస్తుంది, గుర్తుంచుకుంటుంది, కదలికలను నడిపిస్తుంది.',
    },
    {
      id: 'lungs',
      name: 'Lungs',
      te: 'ఊపిరితిత్తులు',
      color: 'bg-sky-600',
      ring: 'border-sky-500 bg-sky-50 text-sky-950',
      jobEn: 'Takes in fresh Oxygen (O₂) from air and breathes out Carbon Dioxide (CO₂).',
      jobTe: 'గాలి నుండి ఆక్సిజన్ (O₂) తీసుకుని, కార్బన్ డయాక్సైడ్ (CO₂) బయటకు పంపుతాయి.',
    },
    {
      id: 'heart',
      name: 'Heart',
      te: 'గుండె',
      color: 'bg-rose-600',
      ring: 'border-rose-500 bg-rose-50 text-rose-950',
      jobEn: 'Muscular pump that beats ~72 times/minute to send oxygen-rich blood everywhere.',
      jobTe: 'నిమిషానికి సుమారు 72 సార్లు కొట్టుకుంటూ శరీరమంతా రక్తాన్ని పంపించే అవయవం.',
    },
    {
      id: 'liver',
      name: 'Liver',
      te: 'కాలేయం',
      color: 'bg-amber-700',
      ring: 'border-amber-500 bg-amber-50 text-amber-950',
      jobEn: 'Largest internal gland — makes bile to digest fats and cleans harmful substances.',
      jobTe: 'అతి పెద్ద అంతర్గత గ్రంథి — కొవ్వులను జీర్ణం చేయడానికి పైత్యరసాన్ని తయారు చేసి రక్తాన్ని శుభ్రం చేస్తుంది.',
    },
    {
      id: 'stomach',
      name: 'Stomach',
      te: 'జీర్ణాశయం',
      color: 'bg-emerald-600',
      ring: 'border-emerald-500 bg-emerald-50 text-emerald-950',
      jobEn: 'Churns swallowed food with digestive juices to turn it into usable nutrients.',
      jobTe: 'మనం తిన్న ఆహారాన్ని జీర్ణరసాలతో కలిపి పోషకాలుగా మారుస్తుంది.',
    },
    {
      id: 'kidneys',
      name: 'Kidneys',
      te: 'మూత్రపిండాలు',
      color: 'bg-indigo-600',
      ring: 'border-indigo-500 bg-indigo-50 text-indigo-950',
      jobEn: 'Two bean-shaped filters that clean waste and extra water from blood as urine.',
      jobTe: 'చిక్కుడు గింజ ఆకారంలోని రెండు అవయవాలు — రక్తం నుండి వ్యర్థాలను వడపోస్తాయి.',
    },
  ];
  const [selected, setSelected] = useState(organs[0]);

  return (
    <div className="grid md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-5">
        <SafeImage
          src={ACADEMY_IMAGES.humanBody}
          alt="Human internal organs labeled diagram showing brain, lungs, heart, liver, stomach, and kidneys."
          className="w-full max-h-[280px] object-contain rounded-lg bg-white border border-slate-100"
          fallbackTitle="Human Body Organs"
        />
      </div>
      <div className="md:col-span-7 space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 no-print">
          {organs.map((org) => {
            const active = org.id === selected.id;
            return (
              <button
                key={org.id}
                type="button"
                onClick={() => setSelected(org)}
                className={`px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                  active ? `${org.color} text-white border-transparent` : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-bold">{org.name}</div>
                <div className={`text-[11px] font-telugu ${active ? 'text-white/90' : 'text-slate-500'}`}>{org.te}</div>
              </button>
            );
          })}
        </div>
        <div className={`rounded-xl border p-4 space-y-1 ${selected.ring}`}>
          <div className="text-sm font-bold">
            {selected.name} · <span className="font-telugu">{selected.te}</span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">{selected.jobEn}</p>
          <p className="text-xs font-telugu opacity-90">{selected.jobTe}</p>
        </div>
      </div>
    </div>
  );
}

export function IndiaDirectionsCompass() {
  const regions = [
    {
      id: 'north',
      dir: 'NORTH (N)',
      name: 'The Himalayas',
      te: 'ఉత్తరం — హిమాలయ పర్వతాలు',
      descEn: 'Snow-capped northern wall protecting India and giving birth to Ganga, Indus & Brahmaputra rivers.',
      descTe: 'మంచుతో కప్పబడిన ఉత్తర పర్వతాలు — గంగా, సింధు, బ్రహ్మపుత్ర నదుల జన్మస్థానం.',
    },
    {
      id: 'center',
      dir: 'CENTRAL / NORTH',
      name: 'Northern Plains',
      te: 'ఉత్తర మైదానాలు',
      descEn: 'Rich fertile river soil where wheat, rice, and sugarcane grow abundantly across India.',
      descTe: 'నదులు తెచ్చిన సారవంతమైన నేల — గోధుమ, వరి పంటలకు ప్రధాన ప్రాంతం.',
    },
    {
      id: 'west',
      dir: 'WEST (W)',
      name: 'Thar Desert & West Coast',
      te: 'పడమర — థార్ ఎడారి & పశ్చిమ తీరం',
      descEn: 'Golden sandy desert in Rajasthan plus Mumbai/Arabian Sea coast with heavy monsoon rain.',
      descTe: 'రాజస్థాన్‌లో థార్ ఎడారి మరియు అరేబియా సముద్ర తీర ప్రాంతం.',
    },
    {
      id: 'east',
      dir: 'EAST (E)',
      name: 'Eastern Plains & Bay of Bengal',
      te: 'తూర్పు — తూర్పు తీరం & బంగాళాఖాతం',
      descEn: 'Includes Andhra Pradesh, Odisha & West Bengal river deltas draining into the Bay of Bengal.',
      descTe: 'ఆంధ్రప్రదేశ్, ఒడిశా & పశ్చిమ బెంగాల్ డెల్టా ప్రాంతాలు.',
    },
    {
      id: 'south',
      dir: 'SOUTH (S)',
      name: 'Deccan Plateau & Peninsula',
      te: 'దక్షిణం — దక్కన్ పీఠభూమి',
      descEn: 'Surrounded by Arabian Sea, Indian Ocean & Bay of Bengal — home to Telangana, AP, TN, Karnataka & Kerala.',
      descTe: 'మూడు వైపులా సముద్రాలు — తెలంగాణ, ఆంధ్రప్రదేశ్, తమిళనాడు, కర్ణాటక & కేరళ రాష్ట్రాలు.',
    },
  ];
  const [active, setActive] = useState(regions[4]);

  return (
    <div className="grid md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-5 flex flex-col items-center">
        <svg viewBox="0 0 260 220" className="w-full max-w-[260px] h-auto rounded-xl bg-sky-50 border border-sky-200">
          {/* Compass Rose */}
          <circle cx="130" cy="110" r="76" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
          <line x1="130" y1="30" x2="130" y2="190" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="50" y1="110" x2="210" y2="110" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* North pointer */}
          <polygon points="130,36 118,110 142,110" fill={active.id === 'north' ? '#dc2626' : '#0284c7'} />
          <polygon points="130,184 118,110 142,110" fill={active.id === 'south' ? '#b45309' : '#94a3b8'} />
          <circle cx="130" cy="110" r="8" fill="#0f172a" />
          {/* Cardinal labels */}
          <text x="130" y="22" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">N (ఉత్తరం)</text>
          <text x="130" y="208" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">S (దక్షిణం)</text>
          <text x="233" y="114" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">E (తూర్పు)</text>
          <text x="27" y="114" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700">W (పడమర)</text>
        </svg>
      </div>

      <div className="md:col-span-7 space-y-3">
        <div className="flex flex-wrap gap-1.5 no-print">
          {regions.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActive(r)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                active.id === r.id
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-1">
          <div className="text-[11px] font-mono font-bold text-sky-800">{active.dir}</div>
          <div className="text-base font-bold text-slate-900">{active.name}</div>
          <div className="text-xs font-telugu font-semibold text-sky-900">{active.te}</div>
          <p className="text-xs sm:text-sm text-slate-700 pt-1">{active.descEn}</p>
          <p className="text-xs font-telugu text-slate-600">{active.descTe}</p>
        </div>
      </div>
    </div>
  );
}

export function HindiVarnamalaBoard() {
  const swar = [
    { ch: 'अ', rom: 'a', word: 'अनार (Anaar)', meaning: 'Pomegranate · దానిమ్మ' },
    { ch: 'आ', rom: 'aa', word: 'आम (Aam)', meaning: 'Mango · మామిడి' },
    { ch: 'इ', rom: 'i', word: 'इमली (Imli)', meaning: 'Tamarind · చింతపండు' },
    { ch: 'ई', rom: 'ee', word: 'ईख (Eekh)', meaning: 'Sugarcane · చెరకు' },
    { ch: 'उ', rom: 'u', word: 'उल्लू (Ullu)', meaning: 'Owl · గుడ్లగూబ' },
    { ch: 'ऊ', rom: 'oo', word: 'ऊन (Oon)', meaning: 'Wool · ఉన్ని' },
    { ch: 'ए', rom: 'e', word: 'एड़ी (Edi)', meaning: 'Heel · మడమ' },
    { ch: 'ऐ', rom: 'ai', word: 'ऐनक (Ainak)', meaning: 'Glasses · కళ్ళద్దాలు' },
    { ch: 'ओ', rom: 'o', word: 'ओखली (Okhli)', meaning: 'Mortar · రోలు' },
    { ch: 'औ', rom: 'au', word: 'औरत (Aurat)', meaning: 'Woman · స్త్రీ' },
  ];
  const [selected, setSelected] = useState(swar[0]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
        {swar.map((v) => {
          const active = v.ch === selected.ch;
          return (
            <button
              key={v.ch}
              type="button"
              onClick={() => {
                setSelected(v);
                speakCue(`${v.rom}. ${v.word.split(' ')[0]}`);
              }}
              className={`rounded-lg border py-2.5 text-center transition-colors cursor-pointer ${
                active ? 'bg-amber-700 text-white border-amber-700' : 'bg-white border-slate-200 text-slate-900 hover:bg-amber-50'
              }`}
            >
              <div className="text-2xl font-bold">{v.ch}</div>
              <div className={`text-[10px] font-mono ${active ? 'text-amber-100' : 'text-slate-500'}`}>{v.rom}</div>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-amber-50/70 border border-amber-200 p-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-white border border-amber-300 flex items-center justify-center text-3xl font-bold text-amber-800">
            {selected.ch}
          </div>
          <div>
            <div className="text-base font-bold text-slate-900">{selected.word}</div>
            <div className="text-xs sm:text-sm font-telugu text-amber-900">{selected.meaning}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => speakCue(`${selected.rom}. ${selected.word}`)}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-amber-300 bg-white hover:bg-amber-100 text-amber-900 cursor-pointer no-print"
        >
          <Volume2 className="w-4 h-4" /> Hear Sound
        </button>
      </div>
    </div>
  );
}

export function GeometryAnglesLab() {
  const [deg, setDeg] = useState(60);
  const rad = (deg * Math.PI) / 180;
  const cx = 150;
  const cy = 148;
  const r = 104;
  const x2 = cx + r * Math.cos(-rad);
  const y2 = cy + r * Math.sin(-rad);
  const arcR = 38;
  const ax = cx + arcR * Math.cos(-rad);
  const ay = cy + arcR * Math.sin(-rad);

  const angleInfo =
    deg === 90
      ? { en: 'Right Angle', te: 'లంబకోణం (సరిగ్గా 90°)', color: '#047857', bg: 'bg-emerald-50 border-emerald-300 text-emerald-950' }
      : deg === 180
        ? { en: 'Straight Angle', te: 'సరళకోణం (సరిగ్గా 180°)', color: '#4338ca', bg: 'bg-indigo-50 border-indigo-300 text-indigo-950' }
        : deg < 90
          ? { en: 'Acute Angle', te: 'అల్పకోణం (90° కంటే తక్కువ)', color: '#0284c7', bg: 'bg-sky-50 border-sky-300 text-sky-950' }
          : { en: 'Obtuse Angle', te: 'అధికకోణం (90° నుండి 180° మధ్య)', color: '#d97706', bg: 'bg-amber-50 border-amber-300 text-amber-950' };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="text-xs sm:text-sm font-medium text-slate-700 space-y-1 flex-1 min-w-[200px]">
          <span className="block">
            Angle Measure: <strong className="font-mono tabular-nums text-slate-900">{deg}°</strong>
          </span>
          <input
            type="range"
            min={10}
            max={180}
            step={5}
            value={deg}
            onChange={(e) => setDeg(Number(e.target.value))}
            className="w-full max-w-xs accent-sky-700"
          />
        </label>
        <div className={`px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-bold ${angleInfo.bg}`}>
          {angleInfo.en} · <span className="font-telugu font-semibold">{angleInfo.te}</span>
        </div>
      </div>

      <svg viewBox="0 0 300 176" className="w-full max-w-md mx-auto h-auto rounded-xl bg-slate-50 border border-slate-200">
        {/* Protractor baseline arc */}
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
        {/* Angle filled wedge */}
        <path d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay} Z`} fill={angleInfo.color} fillOpacity="0.22" />
        <path d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay}`} fill="none" stroke={angleInfo.color} strokeWidth="2.5" />
        {/* Base ray */}
        <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        {/* Moving ray */}
        <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={angleInfo.color} strokeWidth="3.5" strokeLinecap="round" />
        {/* Vertex dot */}
        <circle cx={cx} cy={cy} r="5" fill="#0f172a" />
        <text x={cx + 50} y={cy - 14} fill="#0f172a" fontSize="13" fontWeight="700">{deg}°</text>
        <text x={cx} y={168} textAnchor="middle" fill="#64748b" fontSize="10">0° Baseline → Vertex O → 180°</text>
      </svg>

      <div className="flex flex-wrap justify-center gap-2 no-print text-xs">
        {[
          { label: 'Acute (45°)', val: 45 },
          { label: 'Right (90°)', val: 90 },
          { label: 'Obtuse (135°)', val: 135 },
          { label: 'Straight (180°)', val: 180 },
        ].map((preset) => (
          <button
            key={preset.val}
            type="button"
            onClick={() => setDeg(preset.val)}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 font-semibold text-slate-700 cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function PhotosynthesisDiagram() {
  const steps = [
    {
      id: 'sun',
      title: '1. Sunlight Energy',
      te: 'సూర్యకాంతి శక్తి',
      desc: 'Green chlorophyll inside leaves traps bright sunlight energy.',
      descTe: 'ఆకులలోని పత్రహరితం (క్లోరోఫిల్) సూర్యకాంతి శక్తిని గ్రహిస్తుంది.',
    },
    {
      id: 'air',
      title: '2. Carbon Dioxide (CO₂)',
      te: 'కార్బన్ డయాక్సైడ్ (CO₂)',
      desc: 'Tiny pores called stomata under each leaf breathe in CO₂ from air.',
      descTe: 'ఆకుల అడుగున ఉండే పత్రరంధ్రాలు గాలి నుండి CO₂ ను తీసుకుంటాయి.',
    },
    {
      id: 'water',
      title: '3. Water from Roots',
      te: 'వేర్ల ద్వారా నీరు (H₂O)',
      desc: 'Roots absorb water & minerals from soil and push them up through xylem tubes.',
      descTe: 'వేర్లు నేల నుండి నీరు మరియు ఖనిజాలను గ్రహించి ఆకులకు పంపుతాయి.',
    },
    {
      id: 'food',
      title: '4. Glucose + Oxygen Out',
      te: 'గ్లూకోజ్ ఆహారం + ఆక్సిజన్ (O₂)',
      desc: 'Leaf cooks sweet glucose food for plant growth and releases fresh Oxygen (O₂)!',
      descTe: 'మొక్కకు ఆహారమైన గ్లూకోజ్ తయారై, మనకు ప్రాణవాయువైన ఆక్సిజన్ విడుదల అవుతుంది!',
    },
  ];
  const [idx, setIdx] = useState(0);

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 640 230" className="w-full h-auto rounded-xl bg-sky-50 border border-sky-200">
        {/* Ground & Soil */}
        <rect x="0" y="176" width="640" height="54" fill="#a16207" fillOpacity="0.22" />
        <line x1="0" y1="176" x2="640" y2="176" stroke="#854d0e" strokeWidth="2" />
        {/* Sun */}
        <g onClick={() => setIdx(0)} style={{ cursor: 'pointer' }}>
          <circle cx="96" cy="54" r="30" fill="#f59e0b" />
          <text x="96" y="58" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">SUN</text>
          <line x1="130" y1="64" x2="262" y2="104" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 4" />
          <rect x="132" y="28" width="110" height="24" rx="5" fill={idx === 0 ? '#d97706' : '#ffffff'} stroke="#d97706" />
          <text x="187" y="44" textAnchor="middle" fill={idx === 0 ? '#ffffff' : '#92400e'} fontSize="11" fontWeight="700">1. Sunlight ↓</text>
        </g>
        {/* Plant stem & roots */}
        <line x1="320" y1="176" x2="320" y2="86" stroke="#15803d" strokeWidth="10" strokeLinecap="round" />
        <path d="M320 176 L290 212 M320 176 L320 218 M320 176 L354 212" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        {/* Leaves */}
        <ellipse cx="272" cy="112" rx="46" ry="20" transform="rotate(-18 272 112)" fill="#16a34a" />
        <ellipse cx="368" cy="112" rx="46" ry="20" transform="rotate(18 368 112)" fill="#16a34a" />
        <circle cx="320" cy="68" r="22" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
        {/* CO2 In */}
        <g onClick={() => setIdx(1)} style={{ cursor: 'pointer' }}>
          <rect x="440" y="34" width="136" height="28" rx="6" fill={idx === 1 ? '#475569' : '#ffffff'} stroke="#475569" />
          <text x="508" y="52" textAnchor="middle" fill={idx === 1 ? '#ffffff' : '#1e293b'} fontSize="11" fontWeight="700">2. CO₂ In ←</text>
          <line x1="436" y1="54" x2="388" y2="96" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 4" />
        </g>
        {/* Water up */}
        <g onClick={() => setIdx(2)} style={{ cursor: 'pointer' }}>
          <rect x="86" y="188" width="150" height="26" rx="6" fill={idx === 2 ? '#0284c7' : '#ffffff'} stroke="#0284c7" />
          <text x="161" y="205" textAnchor="middle" fill={idx === 2 ? '#ffffff' : '#0369a1'} fontSize="11" fontWeight="700">3. Water (H₂O) ↑</text>
        </g>
        {/* O2 Out */}
        <g onClick={() => setIdx(3)} style={{ cursor: 'pointer' }}>
          <rect x="424" y="132" width="176" height="28" rx="6" fill={idx === 3 ? '#047857' : '#ffffff'} stroke="#047857" />
          <text x="512" y="150" textAnchor="middle" fill={idx === 3 ? '#ffffff' : '#065f46'} fontSize="11" fontWeight="700">4. Glucose + O₂ Out →</text>
        </g>
      </svg>

      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5 max-w-xl">
          <div className="text-sm font-bold text-emerald-950">
            {steps[idx].title} · <span className="font-telugu">{steps[idx].te}</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-900">{steps[idx].desc}</p>
          <p className="text-xs font-telugu text-emerald-800">{steps[idx].descTe}</p>
        </div>
        <div className="flex gap-1.5 no-print">
          {steps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`w-8 h-8 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                idx === i ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white border-emerald-300 text-emerald-900'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
