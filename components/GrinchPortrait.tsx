export default function GrinchPortrait() {
  return (
    <div className="grinch-portrait">
      <svg viewBox="0 0 520 560" role="img" aria-labelledby="grinch-portrait-title">
        <title id="grinch-portrait-title">Grinch-inspired judge wearing a Christmas sweater</title>
        <defs>
          <linearGradient id="portrait-background" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#173F35" />
            <stop offset="100%" stopColor="#10231F" />
          </linearGradient>
          <linearGradient id="grinch-skin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5E9B70" />
            <stop offset="100%" stopColor="#2F6B4F" />
          </linearGradient>
          <filter id="portrait-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#08130F" floodOpacity="0.35" />
          </filter>
        </defs>

        <rect x="10" y="10" width="500" height="540" rx="42" fill="url(#portrait-background)" />
        <circle cx="260" cy="252" r="188" fill="#2F6B4F" opacity="0.42" />
        <path d="M10 448Q130 394 250 448T510 430V510Q510 550 470 550H50Q10 550 10 510Z" fill="#EAF7EF" opacity="0.08" />
        <circle cx="82" cy="104" r="5" fill="#F2C14E" />
        <circle cx="438" cy="252" r="4" fill="#EAF7EF" opacity="0.8" />
        <circle cx="92" cy="340" r="3" fill="#EAF7EF" opacity="0.65" />
        <path d="M424 94v28M410 108h28" stroke="#F2C14E" strokeWidth="5" strokeLinecap="round" />
        <path d="M82 262v20M72 272h20" stroke="#EAF7EF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

        <g filter="url(#portrait-shadow)">
          <path d="M104 536 120 414Q128 358 194 346H326Q392 358 400 414L416 536Z" fill="#C43D4B" />
          <path d="M120 434H400" stroke="#F2C14E" strokeWidth="18" />
          <path d="M164 382V536M356 382V536" stroke="#EAF7EF" strokeWidth="10" opacity="0.35" />
          <path d="M204 472h28M288 472h28" stroke="#EAF7EF" strokeWidth="8" strokeLinecap="round" opacity="0.75" />

          <path d="M158 218 62 166Q46 158 54 184L102 292Z" fill="url(#grinch-skin)" />
          <path d="M362 218 458 166Q474 158 466 184L418 292Z" fill="url(#grinch-skin)" />
          <path d="M142 218 82 184 116 254Z" fill="#9BC7A5" opacity="0.55" />
          <path d="M378 218 438 184 404 254Z" fill="#9BC7A5" opacity="0.55" />

          <path d="M148 184Q166 108 260 104Q354 108 372 184L356 306Q338 382 260 398Q182 382 164 306Z" fill="url(#grinch-skin)" />
          <path d="M142 166Q160 62 274 48Q364 54 396 142L352 166Q260 122 158 190Z" fill="#C43D4B" />
          <path d="M142 160Q250 104 388 148L372 188Q254 142 154 198Z" fill="#EAF7EF" />
          <circle cx="394" cy="82" r="28" fill="#EAF7EF" />

          <path d="M184 218Q214 198 240 216" fill="none" stroke="#10231F" strokeWidth="12" strokeLinecap="round" />
          <path d="M280 216Q306 198 336 218" fill="none" stroke="#10231F" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="214" cy="246" rx="30" ry="28" fill="#EAF7EF" />
          <ellipse cx="306" cy="246" rx="30" ry="28" fill="#EAF7EF" />
          <ellipse cx="220" cy="250" rx="10" ry="14" fill="#F2C14E" />
          <ellipse cx="300" cy="250" rx="10" ry="14" fill="#F2C14E" />
          <circle cx="222" cy="250" r="5" fill="#10231F" />
          <circle cx="302" cy="250" r="5" fill="#10231F" />

          <path d="M260 242Q238 278 246 314Q260 334 274 314Q282 278 260 242Z" fill="#8FBD98" />
          <path d="M208 340Q260 374 312 340" fill="none" stroke="#10231F" strokeWidth="10" strokeLinecap="round" />
          <path d="M238 354h44" stroke="#EAF7EF" strokeWidth="8" strokeLinecap="round" />
          <path d="M190 366Q260 410 330 366L350 400Q260 452 170 400Z" fill="#EAF7EF" />
        </g>
      </svg>
      <div className="portrait-sticker">Naughty or nice?</div>
    </div>
  );
}
