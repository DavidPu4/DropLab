import { useId } from "react";

type Paint = { body: string; edge: string; metal: string; dark: string };

function Organizer({ body, edge, dark }: Paint) {
  return <g transform="rotate(-10 120 83)">
    <rect x="54" y="43" width="132" height="85" rx="13" fill={edge}/>
    <rect x="60" y="47" width="120" height="69" rx="10" fill="#223f80"/>
    <g transform="rotate(-6 95 58)">
      <rect x="69" y="24" width="55" height="70" rx="5" fill={dark}/>
      <g fill="none" stroke="#ffda8b" strokeWidth="1.6">
        <circle cx="96" cy="45" r="12"/>
        <ellipse cx="96" cy="45" rx="5.5" ry="12"/>
        <path d="M84 45h24M86 39q10 4 20 0M86 51q10-4 20 0"/>
      </g>
    </g>
    <g transform="rotate(15 150 50)">
      <rect x="126" y="22" width="42" height="75" rx="4" fill="white"/>
      <path d="M126 32v-6q0-4 4-4h34q4 0 4 4v6" fill="#ffae52"/>
      <path d="M133 38h28m-28 6h14m-14 6h20" stroke="#b5c8de" strokeWidth="3"/>
    </g>
    <path d="M55 61q0-5 6-4 52 16 117-5 7-2 7 6v52q0 14-14 14H69q-14 0-14-14Z" fill={body}/>
    <path d="M61 63q52 16 118-5v50q0 10-10 10H71q-10 0-10-10Z" fill="none" stroke="white" strokeOpacity=".55" strokeDasharray="3 3"/>
    <path d="M187 76h-28a14 14 0 0 0 0 28h28Z" fill="#19386c" opacity=".3"/>
    <path d="M187 72h-29a14 14 0 0 0 0 28h29Z" fill={edge}/>
    <circle cx="158" cy="86" r="7" fill="#eaaa51"/>
    <circle cx="157" cy="85" r="6" fill="#ffdc92"/>
    <path d="M154 84q1-3 4-3" stroke="white" strokeWidth="2"/>
  </g>;
}

function Roller({ body, edge, metal, dark }: Paint) {
  return <g transform="rotate(32 120 80)">
    <path d="M73 74v13q0 8 8 8h78q8 0 8-8V74" stroke="#526a86" strokeWidth="8" fill="none"/>
    <path d="M73 75v12q0 6 8 6h78q8 0 8-6V75" stroke="#e1f0fd" strokeWidth="4" fill="none"/>
    <rect x="111" y="89" width="18" height="49" rx="9" fill={edge}/>
    <rect x="111" y="89" width="18" height="45" rx="9" fill={body}/>
    <rect x="109" y="89" width="22" height="9" rx="4" fill={dark}/>
    <path d="M116 103v15" stroke="white" opacity=".55" strokeWidth="3"/>
    <circle cx="120" cy="128" r="3" fill={edge}/>
    <g transform="rotate(-90 120 58)">
      <rect x="96" y="2" width="48" height="112" rx="13" fill={body}/>
      <rect x="95" y="11" width="50" height="94" rx="5" fill={metal}/>
      <path d="M96 24q26 17 48 9m-48 15q26 17 48 9m-48 15q26 17 48 9" fill="none" stroke="#9aafc0" strokeWidth="1.4" opacity=".55"/>
      <rect x="103" y="14" width="8" height="88" rx="4" fill="white" opacity=".65"/>
    </g>
    <ellipse cx="168" cy="58" rx="9" ry="22" fill={edge}/>
    <ellipse cx="168" cy="58" rx="6" ry="16" fill={body}/>
    <ellipse cx="169" cy="58" rx="3.5" ry="9" fill={dark}/>
  </g>;
}

function Stand({ metal, dark, body }: Paint) {
  return <g>
    <path d="M41 112l51-22 105 22v7l-51 21-105-21Z" fill="#7f90ad"/>
    <path d="M41 112l51-22 105 22-51 21Z" fill={metal}/>
    <path d="M61 111l35-14 78 16-33 14Z" fill="#bfcbdf"/>
    {[0, 79].map(x => <g key={x} transform={`translate(${x} ${x * .21})`}>
      <path d="M54 111l26-50 20 3-31 50Z" fill={dark}/>
      <path d="M59 111l27-51 13 2-27 52Z" fill={metal}/>
      <circle cx="66" cy="109" r="7" fill="#76849e"/>
      <circle cx="66" cy="108" r="4" fill="#f8fbff"/>
    </g>)}
    <g transform="matrix(1 .21 -.6 .74 92 15)">
      <rect y="7" width="116" height="92" rx="7" fill="#71819c"/>
      <rect width="116" height="92" rx="7" fill={metal} stroke="#fafcff" strokeWidth="1.5"/>
      <rect x="32" y="18" width="52" height="55" rx="9" fill="#a9b6cf"/>
      <rect x="32" y="22" width="52" height="51" rx="9" fill={body}/>
      {[8, 93].map(x => <g key={x}>
        <rect x={x} y="8" width="15" height="62" rx="5" fill={dark}/>
        <path d={`M${x} 87h17v5h-17Z`} fill="#596886"/>
      </g>)}
    </g>
    {[0, 85].map(x => <g key={x} transform={`translate(${x} ${x * .21})`}>
      <path d="M43 84l20 4v9l-20-4Z" fill={dark}/>
      <path d="M43 84l20 4 4-4-20-4Z" fill="white"/>
    </g>)}
  </g>;
}

function Dividers({ body, edge }: Paint) {
  return <g>
    <path d="M33 72l71-43 103 37-71 48Z" fill="#f8d59a"/>
    <path d="M33 72l71-43 103 37v25l-71 48L33 99Z" fill={edge}/>
    <path d="M33 72l71-43 103 37-71 48Z" fill="#ffe4b8"/>
    <path d="M43 72l62-37 91 32-61 41Z" fill="#bf8049"/>
    <path d="M43 72l62-37v23l-39 23Z" fill="#d69b60"/>
    <path d="M66 81l39-23 68 24-38 26Z" fill="#f8ca90"/>
    {[0, 34].map(x => <g key={x} transform={`translate(${x} ${x * .38})`}>
      <path d="M69 82l62-38v21L69 105Z" fill={edge}/>
      <path d="M69 82l-6-2 62-38 6 2Z" fill="#fff0cb"/>
      <path d="M94 68l6-4v21l-6 4Z" fill="#ae6e3f"/>
      <path d="M90 68l6-4 6 2-6 4Z" fill="#fff7e4"/>
    </g>)}
    <path d="M33 72l103 42v25L33 99Z" fill={body}/>
    <path d="M33 72l103 42 71-48" fill="none" stroke="#ffefcc" strokeWidth="3"/>
    <path d="M46 87l18 7m27 13 31 13" stroke="#bf8049" opacity=".5" strokeWidth="1.5"/>
    <path d="M71 101v6l22 9v-6" stroke="#875633" strokeWidth="4" fill="none"/>
  </g>;
}

function Trainer({ body, edge, dark }: Paint) {
  return <g>
    {["M77 64C7 154 208 165 179 89S21 141 158 70", "M82 64C7 122 172 170 191 101S30 63 156 71"].map((d, i) =>
      <g key={d} fill="none">
        <path d={d} stroke={i ? edge : "#253d82"} strokeWidth="9"/>
        <path d={d} stroke={i ? body : "#678cfa"} strokeWidth="6" transform="translate(0 -1)"/>
      </g>)}
    {[0, 1].map(i => <g key={i} transform={i ? "translate(158 70) rotate(24)" : "translate(78 65) rotate(-26)"}>
      <path d="M-25-31L-4-1q4 5 8 0l21-30" stroke="#27364d" strokeWidth="8" fill="none"/>
      <rect x="-31" y="-39" width="62" height="18" rx="8" fill={dark}/>
      <path d="M-24-34h48" stroke="white" opacity=".22" strokeWidth="3"/>
      <path d="M-18-39v18M18-39v18" stroke={body} strokeWidth="4"/>
      <rect x="-7" y="-5" width="14" height="13" rx="3" fill={dark}/>
    </g>)}
  </g>;
}

function Light({ body, dark }: Paint) {
  return <g>
    <path d="M91 48l-51 71 102 10-13-85Z" fill="#fff7b8" opacity=".75"/>
    <path d="M42 111l58 8 53-13v13l-53 16-58-11Z" fill={body}/>
    <path d="M46 103q33-8 54 9 16-16 49-13v17l-49 15-54-10Z" fill="#ced8ee"/>
    <path d="M46 103q34-9 54 9 16-16 49-13v11l-49 15-54-10Z" fill="#fff"/>
    <path d="M100 112v13" stroke="#c9d5f0" strokeWidth="2"/>
    <path d="M155 115C198 100 202 6 122 32" fill="none" stroke="#233357" strokeWidth="10"/>
    <path d="M155 113C198 98 202 4 122 30" fill="none" stroke="#607495" strokeWidth="4"/>
    <g transform="rotate(-19 110 39)">
      <rect x="73" y="24" width="72" height="24" rx="12" fill={dark}/>
      <rect x="79" y="38" width="60" height="12" rx="6" fill="#ffc564"/>
      <rect x="82" y="39" width="54" height="8" rx="4" fill="#fffde7"/>
    </g>
    <path d="M132 130l43-12-3-11-43 12Z" fill={dark}/>
    <rect x="122" y="103" width="57" height="12" rx="6" fill={body} transform="rotate(-10 150 109)"/>
    <circle cx="168" cy="106" r="3" fill="white"/>
    <path d="M86 65l-6 8m25-14-1 11m18-16 4 8" stroke="#f8be48" strokeWidth="3"/>
  </g>;
}

function Ribbon({ body, edge }: Paint) {
  return <g transform="rotate(-10 120 80)">
    <g fill="none">
      <path d="M78 114C53 10 170 7 166 72Q165 93 159 120" stroke={edge} strokeWidth="28"/>
      <path d="M76 111C51 7 168 4 164 69Q163 90 157 117" stroke={body} strokeWidth="23"/>
      <path d="M68 93C60 28 124 12 148 39M160 60q2 10-2 24" stroke="#ffecf3" strokeWidth="5" opacity=".78"/>
    </g>
    {[0, 1].map(i => <g key={i} transform={i ? "translate(159 104) rotate(12)" : "translate(75 98) rotate(-10)"}>
      <rect x="-21" y="-10" width="42" height="23" rx="10" fill={edge}/>
      {[-18,-9,0,9,18].map((x, j) => <g key={x} transform={`translate(${x} 0) rotate(${(j-2)*6})`}>
        <rect x="-6" y={j%2 ? -13 : -10} width="12" height="23" rx="6" fill={j%2 ? edge : body}/>
        <path d="M-2-5v6" stroke="white" opacity=".53" strokeWidth="3"/>
      </g>)}
    </g>)}
  </g>;
}

function Bottle({ body, edge, dark, metal }: Paint) {
  return <g transform="rotate(13 120 80)">
    <path d="M124 30q19-28 28-9t-18 26" stroke="#233953" strokeWidth="7" fill="none"/>
    <path d="M100 35h40v10c0 8 9 9 9 21v62q0 12-12 12h-34q-12 0-12-12V66c0-12 9-13 9-21Z" fill={body}/>
    <path d="M92 124q29 7 56 0v5q0 11-12 11h-32q-12 0-12-11Z" fill={edge}/>
    <path d="M103 60q-4 3-4 12v39" stroke="white" strokeWidth="5" opacity=".48" fill="none"/>
    <rect x="98" y="34" width="44" height="10" rx="4" fill={metal}/>
    <rect x="96" y="19" width="48" height="20" rx="6" fill={dark}/>
    <path d="M102 24h23" stroke="white" opacity=".33" strokeWidth="3"/>
    <ellipse cx="120" cy="20" rx="21" ry="3" fill="#4a6380"/>
  </g>;
}

const samples = {
  "Magnetic travel organizer": [Organizer, "#e3eeff", "#72acff", "#3474ea", "#184aaf"],
  "Pet hair remover roller": [Roller, "#dff5f1", "#78eddc", "#19b4a1", "#147479"],
  "Fold-flat laptop stand": [Stand, "#e7ecf8", "#c2d7ff", "#7e9cde", "#465fa9"],
  "Adjustable drawer dividers": [Dividers, "#fff1dd", "#ffda9e", "#e8a967", "#b37443"],
  "Portable resistance trainer": [Trainer, "#ffe9dd", "#ffb585", "#ff7342", "#bd452e"],
  "Rechargeable reading light": [Light, "#e6e8ff", "#889cff", "#5861cf", "#454098"],
  "Heatless curling ribbon": [Ribbon, "#ffeaef", "#ffc1d5", "#ec80ac", "#bc487e"],
  "Insulated everyday bottle": [Bottle, "#def2fb", "#9bdfff", "#2594d2", "#155398"],
} as const;

export function hasSampleArtwork(name: string): boolean {
  return Object.hasOwn(samples, name);
}

export default function SampleArtwork({ name }: { name: string }) {
  const id = useId();
  if (!hasSampleArtwork(name)) return null;
  const [Product, background, light, main, shade] = samples[name as keyof typeof samples];
  const paint: Paint = {
    body: `url(#${id}-body)`, edge: `url(#${id}-edge)`,
    metal: `url(#${id}-metal)`, dark: `url(#${id}-dark)`,
  };
  return <svg viewBox="0 0 240 160" width="100%" height="100%" aria-hidden="true"
    style={{ background, display: "block" }} strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={`${id}-body`} x2="100%" y2="30%">
        <stop stopColor={light}/><stop offset=".55" stopColor={main}/><stop offset="1" stopColor={shade}/>
      </linearGradient>
      <linearGradient id={`${id}-edge`} x2="20%" y2="100%">
        <stop stopColor={main}/><stop offset="1" stopColor={shade}/>
      </linearGradient>
      <linearGradient id={`${id}-metal`} x2="100%" y2="10%">
        <stop stopColor="#d7e4f3"/><stop offset=".26" stopColor="#fff"/>
        <stop offset=".76" stopColor="#c6d4e9"/><stop offset="1" stopColor="#91a5bf"/>
      </linearGradient>
      <linearGradient id={`${id}-dark`} x2="35%" y2="100%">
        <stop stopColor="#4f688c"/><stop offset="1" stopColor="#15233d"/>
      </linearGradient>
      <radialGradient id={`${id}-shadow`}>
        <stop stopColor={shade} stopOpacity=".3"/><stop offset="1" stopColor={shade} stopOpacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="121" cy="136" rx="85" ry="13" fill={`url(#${id}-shadow)`}/>
    <Product {...paint}/>
  </svg>;
}
