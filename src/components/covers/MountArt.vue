<template>
  <svg class="diagram mount-art" viewBox="0 0 480 270" aria-hidden="true">
    <path d="M0 41H480M0 229H480M39 0V270M442 0V270" stroke="#c1966a" stroke-opacity=".17" stroke-dasharray="4 6"/>
    <path d="M167 143H269" fill="none" stroke="#a37c5d" stroke-width="3" stroke-dasharray="5 6"/>
    <g class="art-out" stroke="#c65232" stroke-width="4" stroke-linecap="round">
      <path d="M201 137l12 12m-12 0 12-12"/>
    </g>
    <g class="art-in">
      <path d="M167 143H269" fill="none" stroke="#248474" stroke-width="3"/>
      <circle class="config-dot" cx="180" cy="143" r="6" fill="#148877"/>
    </g>
    <!-- Back of the directory, file, and the face of the bind mount. -->
    <g class="folder-shadow">
      <path d="M26 196V93q0-8 9-8h43l17 15h74q10 0 10 10v86q0 10-10 10H36q-10 0-10-10" fill="#d28931" stroke="#b87728" stroke-width="2"/>
      <g class="config-sheet">
        <path d="M46 43Q46 35 54 35H132L162 65V165H46Z" fill="#fffefa" stroke="#d3c5ac" stroke-width="2"/>
        <path d="M132 36V56Q132 65 141 65H161" fill="#ebe1cd" stroke="#d3c5ac" stroke-width="2"/>
        <path d="M104 49l21 12v24l-21 12-21-12V61Z" fill="#128062"/>
        <path d="M96 83V63L112 83V63" fill="none" stroke="#fffdf5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="104" y="120" text-anchor="middle" font-size="15" fill="#4a4239">default.conf</text>
        <path d="M64 134H144M64 143H121" stroke="#d6dcce" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g class="folder-face">
        <path d="M27 196 18 126Q17 114 27 114H177Q190 114 188 127L179 196Q178 207 167 207H39Q28 207 27 196Z" fill="#f8b74d" stroke="#d68a2e" stroke-width="2"/>
        <path d="M23 119H184" stroke="#ffd67c" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g fill="#674417" text-anchor="middle">
        <text x="103" y="166" class="art-out" font-size="20">conf.d/</text>
        <text x="103" y="187" class="art-out" font-size="14" font-weight="400">(empty)</text>
        <text x="103" y="190" class="art-in" font-size="18">conf.d/</text>
      </g>
    </g>
    <g class="console-shadow">
      <rect x="226" y="50" width="230" height="170" rx="13" fill="#1f2935"/>
      <path d="M226 83H456" stroke="#42505e"/>
      <circle cx="245" cy="67" r="4" fill="#fc8863"/><circle cx="259" cy="67" r="4" fill="#fad177"/>
      <circle cx="273" cy="67" r="4" fill="#64d6b3"/>
      <text x="437" y="72" fill="#bcc6cd" font-size="14" text-anchor="end" font-weight="400">localhost</text>
      <g fill="#f4f2ed">
        <text x="246" y="117"><tspan fill="#97acae">$ </tspan>nginx -t</text>
        <text x="246" y="154"><tspan fill="#97acae">&gt; </tspan>GET /</text>
      </g>
      <path d="m418 110 6 6 12-14" stroke="#78e7c3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <g class="art-out" fill="#ffa487">
        <path d="M420 141l13 13m-13 0 13-13" stroke="#ffa487" stroke-width="4" stroke-linecap="round"/>
        <text x="246" y="193" font-size="20">No response</text>
      </g>
      <g class="art-in" fill="#78e7c3">
        <path d="m418 147 6 6 12-14" stroke="#78e7c3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <text x="246" y="193" font-size="20">200 OK</text>
      </g>
    </g>
  </svg>
</template>

<style>
.mount-art { background: radial-gradient(#b789541f .9px, transparent 1.3px) center/15px 15px, #fff5e5; }
.mount-art :is(.folder-shadow,.console-shadow) { filter: drop-shadow(0 8px 8px #774c2324); }
.mount-art .config-sheet { transform: translateY(calc(33px - var(--after, 0) * 33px)); transition: transform .48s ease; }
.mount-art .folder-face { transform-origin: 0 207px; transform: scaleY(calc(1 - var(--after, 0) * .44)); transition: transform .45s ease; }
:is(.entry:has(h2 a:is(:hover,:focus-visible), .cover:hover), .post-demo.is-after) .config-dot {
  animation: load-conf .48s .15s ease-in-out both;
}
@keyframes load-conf { from { transform: translateX(-6px); } to { transform: translateX(57px); } }
</style>
