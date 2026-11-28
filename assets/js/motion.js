/**
 * RG SMART HUB — Lightweight SVG Motion Graphics, IoT Edge-Cable Traces & CAD Visuals
 * Ultra-fast vector animations (< 4 KB) for crisp high-FPS web loading.
 */
(function () {
  const scenes = {
    'smart-hub-network': `
      <svg viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smart Home Automation Architecture Diagram">
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#05070A" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <path d="M0 70H560 M0 140H560 M0 210H560 M140 0V280 M280 0V280 M420 0V280" stroke="#38BDF8" stroke-opacity="0.08" stroke-width="1"/>
        <path d="M88 62 H200 L248 118" stroke="#38BDF8" stroke-opacity="0.48" stroke-width="1.5" class="svg-dash-flow"/>
        <path d="M88 218 H200 L248 162" stroke="#38BDF8" stroke-opacity="0.48" stroke-width="1.5" class="svg-dash-flow"/>
        <path d="M472 62 H360 L312 118" stroke="#FF5A1F" stroke-opacity="0.58" stroke-width="1.5" class="svg-dash-flow"/>
        <path d="M472 218 H360 L312 162" stroke="#38BDF8" stroke-opacity="0.48" stroke-width="1.5" class="svg-dash-flow"/>
        <circle r="3.5" fill="#FF5A1F"><animateMotion dur="2.8s" repeatCount="indefinite" path="M88 62 H200 L248 118"/></circle>
        <circle r="3.5" fill="#38BDF8"><animateMotion dur="3.1s" repeatCount="indefinite" path="M88 218 H200 L248 162"/></circle>
        <circle r="3.5" fill="#FF5A1F"><animateMotion dur="2.6s" repeatCount="indefinite" path="M472 62 H360 L312 118"/></circle>
        <circle r="3.5" fill="#38BDF8"><animateMotion dur="3.4s" repeatCount="indefinite" path="M472 218 H360 L312 162"/></circle>
        <circle cx="280" cy="140" r="64" fill="url(#hubGlow)" class="svg-pulse-slow"/>
        <circle cx="280" cy="140" r="46" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"/>
        <rect x="246" y="106" width="68" height="68" rx="4" fill="#0A0E14" stroke="#38BDF8" stroke-width="1.6"/>
        <circle cx="280" cy="140" r="8" fill="#FF5A1F"/>
        <text x="280" y="192" text-anchor="middle" fill="#7DD3FC" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.5">RG IOT CORE BUS</text>
        <g transform="translate(28,36)">
          <rect width="110" height="50" rx="2" fill="#0A0E14" stroke="#38BDF8" stroke-opacity="0.5"/>
          <text x="12" y="22" fill="#FF5A1F" font-family="JetBrains Mono, monospace" font-size="9">01 / LIGHTING</text>
          <text x="12" y="38" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11" font-weight="600">Edge &amp; Touch</text>
        </g>
        <g transform="translate(28,192)">
          <rect width="110" height="50" rx="2" fill="#0A0E14" stroke="#38BDF8" stroke-opacity="0.5"/>
          <text x="12" y="22" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="9">02 / CCTV</text>
          <text x="12" y="38" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11" font-weight="600">CAT6 PoE Line</text>
        </g>
        <g transform="translate(422,36)">
          <rect width="110" height="50" rx="2" fill="#0A0E14" stroke="#FF5A1F" stroke-opacity="0.6"/>
          <text x="12" y="22" fill="#FF5A1F" font-family="JetBrains Mono, monospace" font-size="9">03 / ACCESS</text>
          <text x="12" y="38" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11" font-weight="600">Biometric Bus</text>
        </g>
        <g transform="translate(422,192)">
          <rect width="110" height="50" rx="2" fill="#0A0E14" stroke="#38BDF8" stroke-opacity="0.5"/>
          <text x="12" y="22" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="9">04 / THEATER</text>
          <text x="12" y="38" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11" font-weight="600">Atmos &amp; Cove</text>
        </g>
      </svg>
    `,
    'acoustic-theater': `
      <svg viewBox="0 0 480 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dolby Atmos Acoustic Wave Motion Graphic">
        <path d="M20 110 Q 90 40, 160 110 T 300 110 T 440 110" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.8" class="svg-dash-flow"/>
        <path d="M20 110 Q 90 170, 160 110 T 300 110 T 440 110" stroke="#FF5A1F" stroke-opacity="0.45" stroke-width="1.5" class="svg-dash-flow"/>
        <g fill="#38BDF8">
          <rect x="64" y="70" width="8" height="80" rx="1" class="svg-bar-eq" style="animation-delay:0s"/>
          <rect x="84" y="55" width="8" height="110" rx="1" fill="#FF5A1F" class="svg-bar-eq" style="animation-delay:0.2s"/>
          <rect x="104" y="80" width="8" height="60" rx="1" class="svg-bar-eq" style="animation-delay:0.4s"/>
          <rect x="124" y="45" width="8" height="130" rx="1" class="svg-bar-eq" style="animation-delay:0.1s"/>
          <rect x="144" y="65" width="8" height="90" rx="1" fill="#FF5A1F" class="svg-bar-eq" style="animation-delay:0.35s"/>
          <rect x="328" y="65" width="8" height="90" rx="1" fill="#FF5A1F" class="svg-bar-eq" style="animation-delay:0.25s"/>
          <rect x="348" y="45" width="8" height="130" rx="1" class="svg-bar-eq" style="animation-delay:0.45s"/>
          <rect x="368" y="80" width="8" height="60" rx="1" class="svg-bar-eq" style="animation-delay:0.15s"/>
          <rect x="388" y="55" width="8" height="110" rx="1" fill="#FF5A1F" class="svg-bar-eq" style="animation-delay:0.5s"/>
          <rect x="408" y="70" width="8" height="80" rx="1" class="svg-bar-eq" style="animation-delay:0.3s"/>
        </g>
        <circle cx="240" cy="110" r="46" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.5" class="svg-pulse-slow"/>
        <circle cx="240" cy="110" r="24" fill="#0A0E14" stroke="#FF5A1F" stroke-width="2"/>
        <text x="240" y="192" text-anchor="middle" fill="#7DD3FC" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.4">DOLBY ATMOS &amp; MULTI-ZONE ACOUSTICS</text>
      </svg>
    `,
    'security-radar': `
      <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perimeter Security Radar Sweep">
        <circle cx="180" cy="110" r="88" stroke="#38BDF8" stroke-opacity="0.22" stroke-width="1"/>
        <circle cx="180" cy="110" r="58" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="4 4"/>
        <circle cx="180" cy="110" r="28" stroke="#FF5A1F" stroke-opacity="0.55" stroke-width="1.2"/>
        <line x1="72" y1="110" x2="288" y2="110" stroke="#38BDF8" stroke-opacity="0.18"/>
        <line x1="180" y1="12" x2="180" y2="208" stroke="#38BDF8" stroke-opacity="0.18"/>
        <g class="svg-radar-sweep">
          <path d="M180 110 L180 22 A88 88 0 0 1 256 66 Z" fill="#38BDF8" fill-opacity="0.18"/>
          <line x1="180" y1="110" x2="180" y2="22" stroke="#38BDF8" stroke-width="1.8"/>
        </g>
        <circle cx="222" cy="76" r="4" fill="#FF5A1F" class="svg-pulse-slow"/>
        <circle cx="136" cy="138" r="4" fill="#38BDF8" class="svg-pulse-slow"/>
        <circle cx="180" cy="110" r="5" fill="#FF5A1F"/>
      </svg>
    `,
    'edge-cabling-iot': `
      <svg viewBox="0 0 640 240" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IoT Edge-Lit Cabling and Architectural Conduit Trace">
        <defs>
          <linearGradient id="edgeBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.2"/>
            <stop offset="50%" stop-color="#38BDF8" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#FF5A1F" stop-opacity="0.9"/>
          </linearGradient>
        </defs>
        <rect x="24" y="22" width="592" height="196" rx="2" fill="#05070A" stroke="#38BDF8" stroke-opacity="0.24"/>
        <!-- Edge-lit Architectural Cable Bus along perimeter -->
        <path d="M40 50 H600 V190 H40 Z" stroke="url(#edgeBeam)" stroke-width="1.5" stroke-dasharray="10 6" class="svg-dash-flow"/>
        <!-- Cross Conduit Traces -->
        <path d="M160 50 V120 H480 V190" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.4"/>
        <path d="M320 50 V190" stroke="#FF5A1F" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="5 5"/>
        <!-- Travelling Light Packets on Edge Cable -->
        <circle r="4" fill="#38BDF8">
          <animateMotion dur="5.2s" repeatCount="indefinite" path="M40 50 H600 V190 H40 Z"/>
        </circle>
        <circle r="4" fill="#FF5A1F">
          <animateMotion dur="3.6s" repeatCount="indefinite" path="M160 50 V120 H480 V190"/>
        </circle>
        <circle r="3.5" fill="#FF5A1F">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M320 50 V190"/>
        </circle>
        <!-- Junction Nodes -->
        <circle cx="160" cy="50" r="5" fill="#0A0E14" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="320" cy="50" r="5" fill="#0A0E14" stroke="#FF5A1F" stroke-width="2"/>
        <circle cx="480" cy="120" r="5" fill="#0A0E14" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="320" cy="120" r="8" fill="#FF5A1F"/>
        <!-- Labels -->
        <text x="60" y="42" fill="#7DD3FC" font-family="JetBrains Mono, monospace" font-size="9">EDGE LED COVE BUS • 24V</text>
        <text x="410" y="42" fill="#FF5A1F" font-family="JetBrains Mono, monospace" font-size="9">CAT6 POE + ZIGBEE MESH</text>
        <text x="320" y="208" text-anchor="middle" fill="#CBD5E1" font-family="JetBrains Mono, monospace" font-size="9">CONCEALED IOT CABLING &amp; EDGE-LIT ARCHITECTURE</text>
      </svg>
    `
  };

  const busSvg = `
    <svg viewBox="0 0 1200 36" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="0" y1="18" x2="1200" y2="18" stroke="#38BDF8" stroke-opacity="0.28" stroke-width="1"/>
      <line x1="0" y1="22" x2="1200" y2="22" stroke="#FF5A1F" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="6 8"/>
      <circle cx="120" cy="18" r="3" fill="#38BDF8"/>
      <circle cx="420" cy="18" r="3" fill="#FF5A1F"/>
      <circle cx="780" cy="18" r="3" fill="#38BDF8"/>
      <circle cx="1060" cy="18" r="3" fill="#FF5A1F"/>
      <circle r="4" fill="#38BDF8"><animateMotion dur="4.5s" repeatCount="indefinite" path="M0 18 H1200"/></circle>
      <circle r="3.5" fill="#FF5A1F"><animateMotion dur="6.2s" repeatCount="indefinite" path="M1200 22 H0"/></circle>
    </svg>
  `;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-motion-svg]').forEach((el) => {
      const key = el.getAttribute('data-motion-svg');
      if (scenes[key]) {
        el.innerHTML = scenes[key];
      }
    });
    document.querySelectorAll('[data-iot-bus]').forEach((el) => {
      el.classList.add('iot-cable-strip');
      el.innerHTML = busSvg;
    });
  });
})();
