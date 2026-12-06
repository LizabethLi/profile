// Decorative, local artwork. The native cursor remains the interaction target.
export function PointerCompanion() {
  return `<div class="pointer-companion-layer" aria-hidden="true"><div class="pointer-companion" aria-hidden="true">
    <div class="pointer-companion-facing"><svg class="pointer-companion-cat" viewBox="0 0 32 32" width="32" height="32" focusable="false" shape-rendering="crispEdges">
      <g class="cat-tail"><path fill="var(--cat-outline)" d="M23 17h5v-5h3v8h-3v3h-7v-3h2z"/><path fill="var(--cat-coat)" d="M24 19h4v-5h1v6h-5z"/></g>
      <path fill="var(--cat-outline)" d="M4 3h5v3h8V3h5v5h2v12h-2v8H8v-5H4v-3H2V8h2z"/>
      <path fill="var(--cat-coat)" d="M6 5h2v3h10V5h2v5h2v8h-2v8H10v-5H6v-3H4v-8h2z"/>
      <path fill="var(--cat-ear)" d="M6 7h2v3H6zm12 0h2v3h-2z"/>
      <path fill="var(--cat-cream)" d="M6 15h14v4h-2v5h-6v-5H6z"/>
      <g class="cat-eyes" fill="var(--cat-outline)"><path d="M7 12h2v3H7zm10 0h2v3h-2z"/></g>
      <path fill="var(--cat-outline)" d="M12 16h2v2h-2z"/>
      <path fill="var(--accent)" d="M9 20h12v2H9z"/>
      <path fill="var(--cat-bell)" d="M14 21h3v3h-3z"/>
      <g class="cat-paw cat-paw-back"><path fill="var(--cat-outline)" d="M17 25h6v4h-6z"/><path fill="var(--cat-coat)" d="M18 25h3v2h-3z"/></g>
      <g class="cat-paw cat-paw-front"><path fill="var(--cat-outline)" d="M7 25h6v4H7z"/><path fill="var(--cat-cream)" d="M8 25h3v2H8z"/></g>
    </svg></div>
  </div></div>`;
}
