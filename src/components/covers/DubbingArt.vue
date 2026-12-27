<script setup>
// Draw the illustrative waveform once per path, without hundreds of individual bars.
function wave(peaks, step = 5) {
  return peaks.map((h, i) => `M${i * step} ${-h}v${2 * h}`).join('')
}
const voice = wave([2,6,12,8,15,25,19,9,7,4,11,21,16,27,31,23,12,6,3,4,10,18,15,11,20,28,21,14,7,4,10,13,21,17,10,4])
</script>

<template>
  <svg class="diagram dubbing-art" viewBox="0 0 480 270" aria-hidden="true">
    <path d="M0 63H480M0 203H480" stroke="#9ac4bd" opacity=".6"/>
    <g fill="#204f50" transform="translate(28 16)">
      <path d="M2 22v-6a14 14 0 0 1 28 0v6" fill="none" stroke="#204f50" stroke-width="3.5"/>
      <rect x="0" y="15" width="9" height="14" rx="4"/><rect x="23" y="15" width="9" height="14" rx="4"/>
      <text x="46" y="22" font-size="19">1.30×</text>
    </g>
    <g fill="#276764">
      <rect x="179" y="16" width="122" height="31" rx="15.5" fill="#d2e9e3"/>
      <path d="M194 28v7m5-11v15m5-13v11m5-8v5" fill="none" stroke="#197566" stroke-width="3" stroke-linecap="round"/>
      <text x="222" y="37" font-size="16" letter-spacing="1">24 kHz</text>
      <text x="452" y="38" text-anchor="end">00:03.100</text>
    </g>
    <!-- 434 units = 3,100 ms. The middle cue borrows 4 ms on the left, 346 on the right. -->
    <path d="M23 74H457" stroke="#86ada7" stroke-dasharray="1.4 12.6" stroke-width="6"/>
    <path d="M23 77H457" stroke="#5d8b83" stroke-dasharray="1.4 68.6" stroke-width="12"/>
    <g fill="#c3e4db">
      <rect x="23" y="89" width="137" height="32" rx="6"/>
      <rect class="cue-end" x="306" y="89" width="151" height="32" rx="6"/>
    </g>
    <rect class="cue-slot" x="163" y="89" width="140" height="32" rx="6" fill="#147c6b"/>
    <g text-anchor="middle" fill="#1e5953" font-size="16">
      <text x="91" y="111" class="art-out">1000 ms</text><text x="91" y="111" class="art-in">996 ms</text>
      <text x="233" y="111" class="art-out" fill="white">1000 ms</text>
      <text x="257" y="111" class="art-in" fill="white">1350 ms</text>
      <text x="381" y="111" class="art-out">1100 ms</text><text x="405" y="111" class="art-in">754 ms</text>
    </g>
    <rect x="23" y="129" width="434" height="67" rx="8" fill="#fbfffd"/>
    <path d="M23 163H457" stroke="#c6ddd8"/>
    <g stroke-linecap="round" stroke-width="3.2">
      <path :d="wave([2,4,9,6,14,12,8,5,3,7,12,17,11,6,10,15,9,4,2])"
        transform="translate(34 163)" stroke="#8dbbb1"/>
      <g class="next-voice">
        <path :d="wave([2,5,11,9,6,14,20,16,8,4,7,11,16,9,11,8,6,2])"
          transform="translate(361 163)" stroke="#8dbbb1"/>
      </g>
      <g class="voice">
        <path :d="voice" transform="translate(166 163)" stroke="#147c6b"/>
        <g class="art-out">
          <rect x="303" y="129" width="43" height="67" rx="4" fill="#ffe1cf"/>
          <path :d="wave([7,4,10,13,21,17,10,4])" transform="translate(306 163)" stroke="#c35432"/>
        </g>
      </g>
    </g>
    <g fill="#1d5755" text-anchor="middle">
      <g class="start-guide">
        <path d="M163 122V213" stroke="#216d65" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="163" y="237" class="art-out">1.000</text>
        <text x="163" y="237" class="art-in">0.996</text>
      </g>
      <g class="end-guide">
        <path d="M303 122V213" stroke="currentColor" stroke-width="2.5"/>
        <path d="M295 207H311L303 216Z" fill="currentColor"/>
        <text x="303" y="237" class="art-out" fill="currentColor">2.000</text>
        <text x="303" y="237" class="art-in">2.346</text>
      </g>
    </g>
    <path class="playhead" d="M163 127V199" stroke="#395f67" stroke-width="2" opacity="0"/>
  </svg>
</template>

<style>
.dubbing-art { background: radial-gradient(#87bcb047 1px, transparent 1.3px) center/14px 14px, #eaf6f2; }
.dubbing-art :is(.cue-slot, .cue-end, .start-guide, .end-guide, .voice) { transition: transform .6s cubic-bezier(.25,.75,.2,1), color .36s; }
.dubbing-art .cue-slot { transform-origin: 163px 0; transform: translateX(calc(-.56px * var(--after, 0))) scaleX(calc(1 + .35 * var(--after, 0))); }
.dubbing-art .cue-end { transform-origin: 457px 0; transform: scaleX(calc(1 - .3208 * var(--after, 0))); }
.dubbing-art :is(.start-guide, .voice) { transform: translateX(calc(-.56px * var(--after, 0))); }
.dubbing-art .end-guide { color: #c35432; transform: translateX(calc(48.44px * var(--after, 0))); }
:is(.entry:has(h2 a:is(:hover,:focus-visible), .cover:hover), .post-demo.is-after) .dubbing-art {
  .end-guide { color: #147c6b; }
  .playhead { animation: scan-wave .9s ease-in-out both; }
}
@keyframes scan-wave { 15%,75% { opacity: .9; } to { opacity: 0; transform: translateX(183px); } }
</style>
