export function CloudIllustration() {
  return <svg className="cloud-art" viewBox="0 0 380 220" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="artFace" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#c4d8ff"/></linearGradient>
      <linearGradient id="artSide" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#83aaff"/><stop offset="1" stopColor="#4276e5"/></linearGradient>
    </defs>
    <g stroke="#9bb8f8" strokeWidth="1" opacity=".7">
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M${20+i*33} 135l115 66 115-66`}/>)}
      <path d="m43 132 138 79 156-90M62 118l136 78 156-90M83 106l135 78 142-82"/>
    </g>
    <path d="m75 141 105 59 123-71-103-58Z" fill="#aac5ff" opacity=".65"/>
    <path d="m75 132 105 59 123-71v9l-123 71-105-59Z" fill="#7199f0"/>
    <path d="m75 132 105 59 123-71-103-58Z" fill="#dce8ff" stroke="#a5bfff"/>
    <path d="m119 125 62 35 81-47-62-35Z" fill="#a8c5ff"/>
    <path d="M120 88c-13-13-5-36 12-39 5-23 35-36 55-24 12-8 32-4 41 10 22-4 40 12 42 31 16 5 20 26 7 38-5 5-12 8-20 8l-89 37c-13 5-29 2-36-9-6-8-8-19-5-29Z" fill="url(#artSide)" transform="translate(0 9)"/>
    <path d="M120 88c-13-13-5-36 12-39 5-23 35-36 55-24 12-8 32-4 41 10 22-4 40 12 42 31 16 5 20 26 7 38-5 5-12 8-20 8l-89 37c-13 5-29 2-36-9-6-8-8-19-5-29Z" fill="url(#artFace)" stroke="#a8c2ff" strokeWidth="1.5"/>
    <g stroke="#5e8df0" strokeWidth="3" strokeLinecap="round"><path d="m165 85 19 10 28-16m-28 16v20"/><circle cx="165" cy="85" r="4" fill="#fff"/><circle cx="212" cy="79" r="4" fill="#fff"/><circle cx="184" cy="115" r="4" fill="#fff"/></g>
    <g fill="#6e99f4"><circle cx="63" cy="79" r="3"/><circle cx="313" cy="59" r="3"/><circle cx="325" cy="147" r="3"/></g>
    <g stroke="#91aff4" strokeWidth="1.5"><path d="m63 83 0 17 27 15m223-52v24l-25 15m37 48-25 15"/></g>
  </svg>;
}
