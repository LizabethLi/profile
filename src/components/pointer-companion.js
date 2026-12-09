// Decorative, local artwork. The native cursor remains the interaction target.
export function PointerCompanion() {
  return `<div class="pointer-companion-layer" aria-hidden="true"><div class="pointer-companion" aria-hidden="true">
    <div class="pointer-companion-facing"><svg class="pointer-companion-cat" viewBox="0 0 32 32" width="32" height="32" focusable="false" shape-rendering="crispEdges">
      <g class="cat-tail">
        <path fill="var(--cat-outline)" d="M23 17h5v-5h3v8h-3v3h-7v-3h2z"/>
        <path fill="var(--cat-coat)" d="M24 19h4v-5h1v6h-5z"/>
        <path fill="var(--cat-stripe)" d="M28 14h1v2h-1zm-2 5h2v1h-2zm-3 1h2v2h-2z"/>
      </g>
      <path fill="var(--cat-outline)" d="M4 3h5v3h8V3h5v5h2v12h-2v8H8v-5H4v-3H2V8h2z"/>
      <path fill="var(--cat-coat)" d="M6 5h2v3h10V5h2v5h2v8h-2v8H10v-5H6v-3H4v-8h2z"/>
      <path fill="var(--cat-ear)" d="M6 7h2v3H6zm12 0h2v3h-2z"/>
      <path fill="var(--cat-stripe)" d="M10 7h2v2h1V7h2v2h1V7h2v4h-2v-1h-1v2h-3v-2h-2zM5 11h4v1H5zm12 0h4v1h-4zM4 16h5v1H4zm13 0h5v1h-5zM6 19h4v1H6zm10 0h5v1h-5zM11 22h2v4h-2zm5-1h2v5h-2z"/>
      <path fill="var(--cat-cream)" d="M8 16h10v3h-2v3h-6v-3H8z"/>
      <g class="cat-eyes">
        <path fill="var(--cat-outline)" d="M6 12h4v4H6zm10 0h4v4h-4z"/>
        <path fill="var(--cat-eye)" d="M7 13h2v2H7zm10 0h2v2h-2z"/>
        <path fill="var(--cat-pupil)" d="M8 13h1v2H8zm9 0h1v2h-1z"/>
      </g>
      <path fill="var(--cat-nose)" d="M12 16h2v2h-2z"/>
      <path fill="var(--cat-outline)" d="M11 19h1v1h3v-1h1v2h-5z"/>
      <g class="cat-paw cat-paw-back"><path fill="var(--cat-outline)" d="M17 25h6v4h-6z"/><path fill="var(--cat-coat)" d="M18 25h3v2h-3z"/><path fill="var(--cat-stripe)" d="M19 25h1v2h-1z"/></g>
      <g class="cat-paw cat-paw-front"><path fill="var(--cat-outline)" d="M7 25h6v4H7z"/><path fill="var(--cat-coat)" d="M8 25h3v2H8z"/><path fill="var(--cat-stripe)" d="M9 25h1v2H9z"/></g>
    </svg></div>
  </div></div>`;
}
