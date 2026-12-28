import { GtaArtwork } from "../GtaArtwork";

// Paired with the waterfront. All artwork is decorative and carries no status.
function Mitten() {
  return <g stroke="#143655" strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round">
    <path d="M58 162Q30 132 18 90C11 65 37 52 52 73L74 105 71 91C69 77 83 73 90 86Q113 131 94 147Z" fill="#21b3af"/>
    <path d="M88 88Q100 126 59 143L66 159 93 144Q109 120 88 88" fill="#008586" stroke="none"/>
    <path d="M26 84q-1-8 7-10m10 26 8 12" stroke="#97f7ed" fill="none"/>
    <path d="M75 106q-3 9 3 17" fill="none"/>
    <path d="M47 163 99 137q4-2 6 3l8 17q2 5-2 7l-54 25q-4 2-6-2l-8-18q-2-4 4-6Z" fill="#ffbf39"/>
    <path d="M56 167l6 12m7-18 6 12m7-18 6 12m6-19 6 12" stroke="#df792d" strokeWidth="4"/>
  </g>;
}
export function StudentArtwork({kind}:{kind:string}) {
  const volunteer = ["volunteer","guidance"].includes(kind);
  return <div aria-hidden className="student-art">
    {volunteer || kind==="funding" ? <svg viewBox="0 0 236 202" fill="none" stroke="#143655" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {volunteer ? <>
        <g transform="translate(0 0) rotate(-7 118 102)">
          <Mitten/><g transform="translate(236 0) scale(-1 1)"><Mitten/></g>
          <path d="M118 109C90 89 63 69 63 44 63 15 100 3 118 28 135 3 173 15 173 44 173 70 147 89 118 109Z" fill="#ff7378" strokeWidth="5"/>
          <path d="M169 36q1 34-50 68L90 81Q149 88 169 36Z" fill="#df445f" stroke="none"/>
          <path d="M76 46q0-14 13-17" stroke="#ffdfc8" strokeWidth="7"/>
        </g>
        <path d="M23 41 15 29M38 35l-1-15M202 57l15-7M195 44l7-14" stroke="#267994" strokeWidth="5"/>
      </> : <g transform="rotate(-6 118 101)">
        <path d="M52 131h130v34H52q-14-18 0-34Z" fill="#fffde2"/>
        <path d="M186 129H54c-29 0-29 39 0 39h132v-8H55c-17 0-17-23 0-23h131Z" fill="#fb8267"/>
        <path d="M61 98h131q15 16 0 31H61Z" fill="#fffae2"/>
        <path d="M57 94h133q21 0 21 19t-21 19H57v-8h133q11 0 11-11t-11-11H57Z" fill="#22bead"/>
        <path d="m139 114 19 1v34l-9-6-10 6Z" fill="#ffb839"/>
        <path d="M70 144h45m-10 7h24m-62-40h38" stroke="#ddaf73" strokeWidth="3"/>
        <g transform="translate(1 -9) rotate(11 110 68)">
          <path d="M64 59v34q50 31 98 0V59Z" fill="#318cd5"/>
          <path d="M33 54 113 21l80 33v9l-80 35-80-35Z" fill="#21558f"/>
          <path d="M33 54 113 19l80 35-80 34Z" fill="#58c8f4"/>
          <path d="m58 53 45-20" stroke="#d9ffff" strokeWidth="6"/>
          <path d="M111 54 54 70l-6 9v34" strokeWidth="10"/>
          <path d="M111 54 54 70l-6 9v34" strokeWidth="5" stroke="#ffd452"/>
          <ellipse cx="113" cy="54" rx="10" ry="6" fill="#ffce44"/>
          <path d="m43 107-9 28q10 8 26 0l-7-28Z" fill="#ffb839"/><circle cx="48" cy="106" r="7" fill="#fd7844"/>
        </g>
      </g>}
      <path d="m21 126 4 13 12 4-12 4-4 13-4-13-12-4 12-4ZM200 65l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#ffce49" strokeWidth="3.2"/>
    </svg> : <GtaArtwork role={kind==="learning"?"code":kind==="leadership-careers"?"library":kind==="hours"?"calendar":"saved"} illustration />}
  </div>;
}
