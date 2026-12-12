// Hand-drawn SVG sprites: the keeper and every creature of the observatory.
// Each is a function returning markup, so wounds and auras can tint them.
const wrap = (inner) =>
  `<svg viewBox="0 0 200 185" width="190" height="176" role="img">${inner}</svg>`;

export const SPRITES = {
  keeper: () => wrap(`
    <ellipse cx="100" cy="172" rx="52" ry="9" fill="rgba(0,0,0,.4)"/>
    <path d="M62 168 L74 84 Q100 66 126 84 L138 168 Q100 180 62 168Z" fill="#14505f"/>
    <path d="M74 84 Q100 66 126 84 L122 168 Q100 176 78 168Z" fill="#1d6b74"/>
    <circle cx="100" cy="56" r="24" fill="#f2c99a"/>
    <path d="M70 52 Q100 14 130 52 L136 58 Q100 44 64 58Z" fill="#0d2c38"/>
    <circle cx="91" cy="56" r="3" fill="#24303a"/><circle cx="109" cy="56" r="3" fill="#24303a"/>
    <path d="M92 68 Q100 73 108 68" stroke="#8c5a3a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M126 96 L156 116" stroke="#f2c99a" stroke-width="11" stroke-linecap="round"/>
    <rect x="146" y="104" width="26" height="34" rx="5" fill="#3a2c14" stroke="#f0c46a" stroke-width="3"/>
    <circle cx="159" cy="121" r="8" fill="#ffd97a"/>
    <circle cx="159" cy="121" r="15" fill="rgba(255,217,122,.28)"/>
    <path d="M74 96 L50 128" stroke="#f2c99a" stroke-width="11" stroke-linecap="round"/>
    <path d="M84 118 h32 M86 134 h28" stroke="#f0c46a" stroke-width="4" stroke-linecap="round"/>`),
  crab: () => wrap(`
    <ellipse cx="100" cy="168" rx="62" ry="9" fill="rgba(0,0,0,.4)"/>
    <path d="M40 150 l-24 14 M52 158 l-16 16 M160 150 l24 14 M148 158 l16 16" stroke="#b34a2e" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="100" cy="126" rx="64" ry="42" fill="#d96a3f"/>
    <ellipse cx="100" cy="114" rx="52" ry="32" fill="#e8835a"/>
    <path d="M62 96 q10 -14 22 -6 M116 90 q12 -8 22 6" stroke="#b34a2e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="38" cy="76" r="24" fill="#d96a3f"/><path d="M38 76 l-16 -20 M38 76 l18 -16" stroke="#b34a2e" stroke-width="10" stroke-linecap="round"/>
    <circle cx="162" cy="76" r="24" fill="#d96a3f"/><path d="M162 76 l16 -20 M162 76 l-18 -16" stroke="#b34a2e" stroke-width="10" stroke-linecap="round"/>
    <path d="M86 88 v-22 M114 88 v-22" stroke="#b34a2e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="86" cy="60" r="9" fill="#fff"/><circle cx="114" cy="60" r="9" fill="#fff"/>
    <circle cx="86" cy="61" r="4.5" fill="#24303a"/><circle cx="114" cy="61" r="4.5" fill="#24303a"/>
    <path d="M84 132 q16 10 32 0" stroke="#7a2e18" stroke-width="5" fill="none" stroke-linecap="round"/>`),
  jelly: () => wrap(`
    <ellipse cx="100" cy="172" rx="44" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M52 96 q-8 44 6 66 M78 104 q-4 40 4 60 M104 104 q4 40 -2 62 M130 102 q8 38 0 58 M150 94 q10 40 -2 62"
      stroke="#b08fd9" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M38 98 a62 56 0 0 1 124 0 q-16 12 -31 2 q-15 12 -31 1 q-16 11 -31 0 q-15 10 -31 -3Z" fill="#c9a8ec"/>
    <path d="M52 84 a50 42 0 0 1 40 -34" stroke="#efe4ff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="82" cy="72" r="6" fill="#3a2a5a"/><circle cx="118" cy="72" r="6" fill="#3a2a5a"/>
    <path d="M90 88 q10 7 20 0" stroke="#3a2a5a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="64" cy="84" r="7" fill="#e8a8d8" opacity=".8"/><circle cx="136" cy="84" r="7" fill="#e8a8d8" opacity=".8"/>`),
  eel: () => wrap(`
    <ellipse cx="100" cy="170" rx="58" ry="9" fill="rgba(0,0,0,.4)"/>
    <path d="M30 156 q44 -6 40 -38 q-4 -30 34 -34 q40 -4 44 -40" stroke="#2e9e8f" stroke-width="30" fill="none" stroke-linecap="round"/>
    <path d="M30 156 q44 -6 40 -38 q-4 -30 34 -34 q40 -4 44 -40" stroke="#57c4b2" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M52 128 l-16 10 M84 96 l-18 4 M122 76 l-14 -8" stroke="#f0c46a" stroke-width="6" stroke-linecap="round"/>
    <circle cx="150" cy="42" r="21" fill="#57c4b2"/>
    <path d="M150 30 q22 2 24 14 q-12 8 -24 4Z" fill="#2e9e8f"/>
    <circle cx="146" cy="38" r="4.5" fill="#10222b"/>
    <path d="M158 52 l4 8 M168 50 l3 8" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M128 22 q8 -14 22 -14" stroke="#f0c46a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="152" cy="6" r="6" fill="#ffd97a"/>`),
  diver: () => wrap(`
    <ellipse cx="100" cy="172" rx="48" ry="9" fill="rgba(0,0,0,.4)"/>
    <path d="M66 168 L76 92 h48 L134 168 Q100 178 66 168Z" fill="#5a4a2a"/>
    <path d="M76 92 h48 l4 76 Q100 176 72 168Z" fill="#7a6535"/>
    <circle cx="100" cy="58" r="34" fill="#b08a4a"/>
    <circle cx="100" cy="58" r="34" fill="none" stroke="#8a6420" stroke-width="5"/>
    <circle cx="100" cy="58" r="21" fill="#12333f"/>
    <circle cx="93" cy="54" r="4" fill="#7fd4c1"/><circle cx="107" cy="54" r="4" fill="#7fd4c1"/>
    <path d="M92 68 q8 5 16 0" stroke="#7fd4c1" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M66 40 a34 34 0 0 1 30 -16 M134 40 a34 34 0 0 0 -30 -16" stroke="#8a6420" stroke-width="6" fill="none"/>
    <path d="M128 104 L162 84" stroke="#7a6535" stroke-width="13" stroke-linecap="round"/>
    <path d="M162 84 l14 -26" stroke="#d9d9d9" stroke-width="6" stroke-linecap="round"/>
    <path d="M72 104 L44 132" stroke="#7a6535" stroke-width="13" stroke-linecap="round"/>
    <circle cx="100" cy="118" r="10" fill="#f0c46a"/>`),
  angler: () => wrap(`
    <ellipse cx="100" cy="170" rx="60" ry="9" fill="rgba(0,0,0,.4)"/>
    <path d="M34 112 q10 -52 74 -54 q58 -2 66 40 q6 34 -30 48 q-52 20 -92 -4 q-24 -14 -18 -30Z" fill="#3a5a7a"/>
    <path d="M48 128 q40 26 88 8" stroke="#5a84a8" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M58 108 q30 22 66 6 l-8 18 q-30 8 -52 -6Z" fill="#12222e"/>
    <path d="M70 116 l5 12 M92 122 l5 12 M114 118 l4 11" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="66" cy="84" r="8" fill="#ffd97a"/><circle cx="66" cy="84" r="3.5" fill="#10222b"/>
    <path d="M96 58 q6 -34 44 -40" stroke="#3a5a7a" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="146" cy="20" r="12" fill="#ffd97a"/><circle cx="146" cy="20" r="22" fill="rgba(255,217,122,.25)"/>
    <path d="M160 108 l26 -18 M160 128 l28 6" stroke="#3a5a7a" stroke-width="12" stroke-linecap="round"/>`),
  barnacle: () => wrap(`
    <ellipse cx="100" cy="172" rx="52" ry="9" fill="rgba(0,0,0,.4)"/>
    <path d="M58 168 L66 78 Q100 58 134 78 L142 168 Q100 180 58 168Z" fill="#6b7a72"/>
    <path d="M66 78 Q100 58 134 78 L130 168 Q100 176 70 168Z" fill="#87998d"/>
    <circle cx="78" cy="104" r="13" fill="#d8cfc0"/><circle cx="78" cy="104" r="6" fill="#8a7a62"/>
    <circle cx="120" cy="128" r="16" fill="#d8cfc0"/><circle cx="120" cy="128" r="7" fill="#8a7a62"/>
    <circle cx="92" cy="150" r="10" fill="#d8cfc0"/><circle cx="92" cy="150" r="4.5" fill="#8a7a62"/>
    <rect x="76" y="34" width="48" height="40" rx="12" fill="#5a6a62"/>
    <path d="M84 54 h32" stroke="#ffd97a" stroke-width="7" stroke-linecap="round"/>
    <path d="M134 96 L168 120" stroke="#87998d" stroke-width="14" stroke-linecap="round"/>
    <path d="M168 120 l18 -8 -4 22Z" fill="#c9d4cc"/>
    <path d="M66 96 L36 126" stroke="#87998d" stroke-width="14" stroke-linecap="round"/>
    <path d="M20 104 h34 v44 q-17 12 -34 0Z" fill="#4a5a52" stroke="#f0c46a" stroke-width="3"/>`),
  warden: () => wrap(`
    <ellipse cx="100" cy="172" rx="54" ry="9" fill="rgba(0,0,0,.45)"/>
    <path d="M54 170 L68 70 Q100 50 132 70 L146 170 Q100 184 54 170Z" fill="#2a3a6b"/>
    <path d="M68 70 Q100 50 132 70 L128 170 Q100 178 72 170Z" fill="#3a4f8c"/>
    <circle cx="100" cy="44" r="27" fill="#dfe9ff"/>
    <circle cx="100" cy="44" r="27" fill="none" stroke="#f0c46a" stroke-width="4"/>
    <path d="M82 38 q9 -7 18 0 M100 38 q9 -7 18 0" stroke="#2a3a6b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M88 58 q12 8 24 0" stroke="#2a3a6b" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M100 96 l7 16 17 2 -13 11 4 17 -15 -9 -15 9 4 -17 -13 -11 17 -2Z" fill="#ffd97a"/>
    <path d="M132 92 L168 66" stroke="#3a4f8c" stroke-width="13" stroke-linecap="round"/>
    <circle cx="174" cy="60" r="13" fill="#bfe3ff"/><circle cx="174" cy="60" r="22" fill="rgba(160,210,255,.3)"/>
    <path d="M68 92 L38 124" stroke="#3a4f8c" stroke-width="13" stroke-linecap="round"/>`),
  kraken: () => wrap(`
    <ellipse cx="100" cy="172" rx="66" ry="10" fill="rgba(0,0,0,.45)"/>
    <path d="M34 168 q-16 -52 14 -78 M58 172 q-8 -44 12 -66 M142 172 q8 -44 -12 -66 M166 168 q16 -52 -14 -78"
      stroke="#7a3a6b" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M52 110 a52 58 0 0 1 96 0 q4 40 -20 56 q-28 16 -56 0 q-24 -16 -20 -56Z" fill="#9a4f8c"/>
    <path d="M66 76 a44 44 0 0 1 34 -24" stroke="#d89ac8" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="80" cy="104" r="10" fill="#fff"/><circle cx="120" cy="104" r="10" fill="#fff"/>
    <circle cx="80" cy="105" r="5" fill="#2a1024"/><circle cx="120" cy="105" r="5" fill="#2a1024"/>
    <path d="M84 138 q16 10 32 0" stroke="#4a1e40" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="44" cy="132" r="6" fill="#e8c8e0"/><circle cx="156" cy="132" r="6" fill="#e8c8e0"/>
    <circle cx="62" cy="152" r="5" fill="#e8c8e0"/><circle cx="138" cy="152" r="5" fill="#e8c8e0"/>`),
  astronomer: () => wrap(`
    <ellipse cx="100" cy="174" rx="58" ry="10" fill="rgba(0,0,0,.5)"/>
    <path d="M48 172 L62 66 Q100 42 138 66 L152 172 Q100 186 48 172Z" fill="#1c2447"/>
    <path d="M62 66 Q100 42 138 66 L134 172 Q100 180 66 172Z" fill="#2a3468"/>
    <circle cx="100" cy="46" r="26" fill="#e8dcc8"/>
    <path d="M62 34 Q100 -6 138 34 L146 42 Q100 24 54 42Z" fill="#141c3a"/>
    <circle cx="100" cy="16" r="7" fill="#ffd97a"/>
    <circle cx="90" cy="46" r="4" fill="#141c3a"/><circle cx="110" cy="46" r="4" fill="#141c3a"/>
    <path d="M90 60 q10 6 20 0" stroke="#8c6a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M78 96 a30 30 0 1 0 44 0 a30 30 0 1 0 -44 0" fill="none" stroke="#f0c46a" stroke-width="4"/>
    <path d="M70 96 h60 M100 66 v60" stroke="#f0c46a" stroke-width="3"/>
    <circle cx="100" cy="96" r="9" fill="#ffd97a"/>
    <path d="M138 88 L172 58" stroke="#2a3468" stroke-width="14" stroke-linecap="round"/>
    <path d="M172 58 l10 -30" stroke="#d9d9d9" stroke-width="6" stroke-linecap="round"/>
    <circle cx="184" cy="22" r="9" fill="#bfe3ff"/><circle cx="184" cy="22" r="17" fill="rgba(160,210,255,.3)"/>
    <path d="M62 88 L30 120" stroke="#2a3468" stroke-width="14" stroke-linecap="round"/>
    <circle cx="80" cy="140" r="4" fill="#ffe9b8"/><circle cx="118" cy="150" r="3.4" fill="#ffe9b8"/><circle cx="96" cy="158" r="3" fill="#cfeee2"/>`),
};
