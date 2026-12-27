<template>
  <svg class="diagram cadence-art" viewBox="0 0 480 270" aria-hidden="true">
    <g fill="#b6ceff">
      <path d="M25 57h3v3h-3zM61 133h2v2h-2zM125 21h2v2h-2zM185 47h3v3h-3zM201 129h2v2h-2zM266 22h2v2h-2zM303 59h3v3h-3zM369 122h2v2h-2zM438 49h3v3h-3zM460 126h2v2h-2z"/>
      <path d="M150 118h11m-5.5-5.5v11M226 34h9m-4.5-4.5v9M443 23h7m-3.5-3.5v7" stroke="#97befe" stroke-width="2"/>
    </g>
    <g transform="translate(353 21) rotate(-18)">
      <ellipse rx="55" ry="12" fill="none" stroke="#6a64b2" stroke-width="3"/>
      <circle r="34" fill="#6351a7"/>
      <path d="M-33 8A34 34 0 0 0 31 14L21 16H-20L-25 8Z" fill="#433d85"/>
      <path d="M-55 0a55 12 0 0 0 110 0" stroke="#a797f0" fill="none" stroke-width="3"/>
    </g>
    <g transform="translate(29 22)" fill="#75f3cb">
      <path d="M0 12 9 3l9 9m-18 8 9-9 9 9" stroke="currentColor" color="#75f3cb" fill="none" stroke-width="4"/>
      <text x="27" y="18" font-size="20">+12%</text>
    </g>
    <!-- Sprite and exhaust -->
    <g class="fighter" shape-rendering="crispEdges">
      <path d="M29 90H55V84H71V105H47V100H23V95H38Z" fill="#fe8464"/>
      <path d="M41 95H53V89H74V99H45Z" fill="#ffe19a"/>
      <path d="M63 58H82V64H94V70H104V78H120V83H134V89H145V98H134V104H119V110H104V118H94V124H82V130H63V118H71V106H61V82H71V70H63Z" fill="#6d9bff"/>
      <path d="M69 58H82V64H94V70H104V78H120V83H134V89H145V94H82V89H68V82H84V78H80V71H69ZM83 100H129V105H106V111H96V116H85V122H72V117H80V110H83Z" fill="#e3f5ff"/>
      <path d="M94 89V83H101V78H114V82H123V89Z" fill="#214b92"/>
      <path d="M101 81H113V86H101Z" fill="#75f3e5"/>
      <path d="M61 76H86V82H61ZM61 106H86V112H61Z" fill="#ff9672"/>
      <path d="M55 87H66V101H55ZM76 92H98V98H76Z" fill="#a2d4ff"/>
    </g>
    <path d="M151 94H398" stroke="#8fdaff" stroke-dasharray="3 8" opacity=".4"/>
    <g class="volleys" stroke-linecap="round">
      <g v-for="n in 3" :key="n" :transform="'translate(' + (n * 70 + 106) + ' 94)'">
        <path d="M-17 0H13" stroke="#5ae4ea" stroke-width="9" opacity=".35"/>
        <path d="M-5 0H14" stroke="#acffff" stroke-width="5"/>
      </g>
    </g>
    <g class="rock" transform="translate(410 93)">
      <path d="M-26-13-15-25 7-29 26-15 32 4 18 24-6 29-25 16-31 0Z" fill="#b397cc"/>
      <path d="M-31 0-18-10-15 6 3 12 15 5 26-15 32 4 18 24-6 29-25 16Z" fill="#705389"/>
      <path d="M-13-15-7-20 3-17 1-9-8-7ZM8-3 15-6 15 1 9 3ZM-7 17 1 14 6 20-3 23Z" fill="#4b3969"/>
      <path d="M-24-15-15-25 5-29" fill="none" stroke="#edd0e6" stroke-width="3"/>
    </g>
    <path class="hit" d="M378 94 354 85 371 86 369 67 383 84 399 71 392 90 410 98 391 99 394 119 381 104 365 116Z" fill="#ffe988"/>
    <!-- One tick per logic frame. Both versions fire on frames 0 and 7. -->
    <rect y="149" width="480" height="121" fill="#0a182f" opacity=".81"/>
    <path d="M0 149H480M43 206H437" stroke="#59739b"/>
    <g fill="#adc4e6" font-size="15" letter-spacing="1.2">
      <text x="36" y="178">60 HZ</text>
      <text x="444" y="178" text-anchor="end" class="art-out" fill="#ffb488">7.00 FRAMES</text>
      <text x="444" y="178" text-anchor="end" class="art-in" fill="#74f2d1">6.25 FRAMES</text>
    </g>
    <path d="M44 206H437" stroke="#95a7c0" stroke-width="9" stroke-dasharray="1 13"/>
    <g v-for="(frame,i) in [0,7,14,21,28]" :key="frame" :transform="'translate(' + (44 + frame * 14) + ' 206)'">
      <g class="shot" :style="{ '--delta': -14 * Math.max(0, i - 1) + 'px' }" text-anchor="middle">
        <path d="M-7 12V-6L-3-12H3L7-6V12Z" fill="currentColor"/>
        <path d="M-7 6H7" stroke="#192542" stroke-width="2.5"/>
        <text y="41" fill="#e6f0ff" class="art-out">{{ frame }}</text>
        <text y="41" fill="#e6f0ff" class="art-in">{{ Math.ceil(i * 6.25) }}</text>
      </g>
    </g>
  </svg>
</template>

<style>
.cadence-art { background: radial-gradient(ellipse at 65% 26%, #393873, transparent 55%), linear-gradient(155deg,#0c1a33,#1d3158); }
.cadence-art .shot {
  color: #ffad79;
  transform: translateX(calc(var(--delta) * var(--after, 0)));
  transition: transform .52s cubic-bezier(.2,.7,.2,1), color .4s;
}
.cadence-art .fighter { transition: transform .45s; transform: translateX(calc(9px * var(--after, 0))); }
.cadence-art .volleys { filter: drop-shadow(0 0 5px #65f5ff99); }
.cadence-art .hit { opacity: 0; transform-origin: 382px 94px; }
:is(.entry:has(h2 a:is(:hover,:focus-visible), .cover:hover), .post-demo.is-after) .cadence-art {
  .shot { color: #74f2d1; }
  .volleys { animation: fire-shot .32s ease-in 2; }
  .hit { animation: flash-hit .32s .16s ease-out 2; }
}
@keyframes fire-shot { from { transform: translateX(-21px); } to { transform: translateX(50px); } }
@keyframes flash-hit { 0% { opacity: 0; transform: scale(.3); } 40% { opacity: 1; } 100% { opacity: 0; transform: scale(1.18); } }
</style>
