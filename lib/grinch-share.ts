import { Buffer } from "node:buffer";

const grinchSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <rect width="200" height="200" rx="38" fill="#173F35"/>
  <circle cx="100" cy="105" r="70" fill="#2F6B4F" opacity="0.45"/>
  <path d="M58 91 20 62Q12 55 18 72L48 119Z" fill="#5E9B70"/>
  <path d="M142 91 180 62Q188 55 182 72L152 119Z" fill="#5E9B70"/>
  <path d="M58 78Q64 38 100 34Q136 38 142 78L134 132Q122 160 100 164Q78 160 66 132Z" fill="#5E9B70"/>
  <path d="M54 66Q62 22 106 18Q151 22 162 58L144 72Q100 48 62 80Z" fill="#C43D4B"/>
  <path d="M57 64Q100 42 153 60L145 77Q100 59 64 80Z" fill="#EAF7EF"/>
  <circle cx="157" cy="30" r="14" fill="#EAF7EF"/>
  <path d="M66 96Q78 86 90 96M110 96Q122 86 134 96" fill="none" stroke="#10231F" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="79" cy="108" rx="16" ry="14" fill="#EAF7EF"/>
  <ellipse cx="121" cy="108" rx="16" ry="14" fill="#EAF7EF"/>
  <circle cx="82" cy="110" r="5" fill="#F2C14E"/>
  <circle cx="118" cy="110" r="5" fill="#F2C14E"/>
  <circle cx="83" cy="111" r="2.5" fill="#10231F"/>
  <circle cx="117" cy="111" r="2.5" fill="#10231F"/>
  <path d="M100 111Q91 128 96 139Q100 145 104 139Q109 128 100 111Z" fill="#8FBD98"/>
  <path d="M76 145Q100 158 124 145" fill="none" stroke="#10231F" stroke-width="6" stroke-linecap="round"/>
  <path d="M88 151 92 160M112 151 108 160" stroke="#EAF7EF" stroke-width="5" stroke-linecap="round"/>
</svg>`;

export const grinchShareMark = `data:image/svg+xml;base64,${Buffer.from(grinchSvg).toString("base64")}`;
