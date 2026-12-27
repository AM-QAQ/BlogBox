<script setup>
import CadenceArt from './covers/CadenceArt.vue'
import DubbingArt from './covers/DubbingArt.vue'
import MountArt from './covers/MountArt.vue'

defineProps({ cover: { type: String, required: true } })
</script>

<template>
  <CadenceArt v-if="cover === 'cadence'"/>
  <DubbingArt v-else-if="cover === 'dubbing'"/>
  <MountArt v-else-if="cover === 'mount'"/>
  <svg v-else-if="cover === 'cursor'" class="cursor-art" viewBox="0 0 480 270" aria-hidden="true">
    <path d="M0 91H480M0 177H480M130 0V270M345 0V270" stroke="#486dba" stroke-opacity=".12"/>
    <path d="M128 95C258 -10 201 249 340 156" fill="none" stroke="#6591ed" stroke-dasharray="6 6" stroke-width="2.5"/>
    <g transform="translate(130 91) rotate(-12)">
      <path d="M-33-12V-33H-12M12-33H33V-12M33 12V33H12M-12 33H-33V12" fill="none" stroke="#3066da" stroke-width="5"/>
      <path d="M-9-9 9 9M-9 9 9-9" stroke="#6797f8" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="pointer">
      <circle cx="340" cy="156" r="29" fill="#316eef" fill-opacity=".14"/>
      <circle cx="340" cy="156" r="8" fill="#326bef"/>
      <path d="M344 162l12 66 14-23 26-7z" stroke="white" stroke-width="5" stroke-linejoin="round" fill="#182132"/>
      <rect x="216" y="199" width="119" height="31" rx="15" fill="#316eef"/>
      <text x="275" y="220" text-anchor="middle" font-size="17" font-family="Consolas, monospace" fill="white">hoverTarget</text>
    </g>
  </svg>
  <svg v-else-if="cover === 'scroll'" class="scroll-art" viewBox="0 0 480 270" aria-hidden="true">
    <rect width="480" height="270" fill="#112a4c" opacity=".12"/>
    <g style="filter:drop-shadow(0 10px 20px #0f203b45)">
      <rect x="102" y="39" width="276" height="192" rx="14" fill="#fafbfd" fill-opacity=".96"/>
      <g fill="#8e9cad"><circle cx="122" cy="56" r="4"/><circle cx="135" cy="56" r="4"/><circle cx="148" cy="56" r="4"/></g>
      <path d="M102 73H378" stroke="#d7dee7"/>
      <text x="126" y="113" fill="#233147" font-size="23" font-weight="600">Smooth scroll</text>
      <g stroke-linecap="round" stroke="#c1cbda" stroke-width="7">
        <path d="M130 136H304M130 153H319M130 170H221M130 199H280"/>
        <path d="M361 89V213" stroke="#e2e7ee" stroke-width="5"/>
        <path class="thumb" d="M361 103V143" stroke="#4776f2" stroke-width="6"/>
      </g>
    </g>
    <g class="wheel">
      <circle cx="325" cy="194" r="32" fill="#3365ec"/>
      <path d="M325 177V211M314 200L325 211L336 200" stroke="white" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>
  <svg v-else-if="cover === 'sse'" class="sse-art" viewBox="0 0 480 270" aria-hidden="true">
    <g font-family="Consolas, monospace" font-size="14" fill="#acbbcd">
      <text x="61" y="59">Server</text><text x="375" y="59">Client</text>
      <path d="M86 72V229M400 72V229" fill="none" stroke="#7a8ea7" stroke-dasharray="4 5"/>
      <path d="M86 101H400L391 96M391 106L400 101" stroke="#64e7cc" fill="none" stroke-width="2"/>
      <text x="243" y="90" text-anchor="middle" fill="#64e7cc">connected</text>
      <path d="M86 153H292" stroke="#ff9366" stroke-width="2"/>
      <path d="M292 153H400" stroke="#ff9366" stroke-dasharray="3 5" opacity=".6"/>
      <path d="M299 148L309 158M309 148L299 158" stroke="#ff9366" stroke-width="2.5"/>
      <text x="243" y="142" text-anchor="middle" fill="#ff9366">message</text>
      <path d="M86 205H400L391 200M391 210L400 205" stroke="#75acff" fill="none" stroke-width="2"/>
      <text x="243" y="194" text-anchor="middle" fill="#75acff">@Async</text>
      <circle cx="86" cy="101" r="5" fill="#64e7cc"/><circle cx="86" cy="153" r="5" fill="#ff9366"/>
      <circle class="packet" cx="86" cy="205" r="6" fill="#86baff"/>
    </g>
  </svg>
  <svg v-else-if="cover === 'hover'" class="hover-art" viewBox="0 0 480 270" aria-hidden="true">
    <path d="M0 86H480M0 168H480M108 0V270M372 0V270" stroke="#ac8670" stroke-opacity=".25" stroke-dasharray="5 5"/>
    <text x="240" y="163" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="96" font-style="italic" fill="#402c25">Hover</text>
    <path class="underline" d="M109 184H370" stroke="#fa6837" stroke-width="8"/>
    <path d="M322 170l11 56 11-21 24-6z" fill="#241d19" stroke="white" stroke-linejoin="round" stroke-width="4"/>
  </svg>
  <img v-else :src="cover" alt="" loading="lazy">
</template>

<style>
.cover > :is(svg, img) { width: 100%; height: 100%; object-fit: cover; }
.cursor-art { background: radial-gradient(#87a4d051 1px, transparent 1.3px) center/14px 14px, #edf3ff; }
.pointer { filter: drop-shadow(0 3px 5px #375da536); transition: transform .48s cubic-bezier(.18,.73,.25,1.25); }
.scroll-art { background: var(--mountain) center 30% / cover; }
.thumb, .wheel { transition: transform .5s ease; }
.sse-art { background: radial-gradient(#41496266 .8px, transparent 1.2px) center/14px 14px, #12151e; }
.hover-art { background: #fff4e9; }
.diagram { display: block; width: 100%; height: auto; font: 600 17px/1 Consolas, monospace; }
.diagram .art-in, .diagram .art-out { transition: opacity .24s; }
.diagram .art-in { opacity: var(--after, 0); }
.diagram .art-out { opacity: calc(1 - var(--after, 0)); }
.entry:has(h2 a:is(:hover,:focus-visible), .cover:hover), .post-demo.is-after { --after: 1; }
.entry:has(h2 a:is(:hover,:focus-visible), .cover:hover) {
  .pointer { transform: translate(-30px, -17px); }
  .thumb { transform: translateY(58px); }
  .wheel { transform: translateY(9px); }
  .packet { animation: deliver .85s ease-in-out both; }
  .underline { animation: draw .6s ease-out; }
}
@keyframes deliver { to { transform: translateX(314px); } }
@keyframes draw { from { stroke-dasharray: 0 270; } to { stroke-dasharray: 270 270; } }
</style>
