/** Stage Flow symbol, same geometry as the platform's LogoMark. */
export function BrandMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 386 262"
      width={size}
      height={(size * 262) / 386}
      className={className}
      aria-hidden="true"
    >
      <polygon points="75,52 112,2 386,2 355,52" fill="#C6EC1B" />
      <polygon points="75,55 150,55 236,193 208,260" fill="#89A400" />
      <polygon points="217,126 244,70 364,70 331,126" fill="#89A400" />
      <polygon points="0,260 27,193 163,193 207,260" fill="#C6EC1B" />
    </svg>
  );
}

/** STG.FLW wordmark followed by the product name. */
export function BrandWordmark({ size = 20 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2 font-brand">
      <BrandMark size={size} />
      <span className="text-[11px] tracking-[0.02em] text-[var(--color-text-heading)]">
        <span className="font-extrabold">STG</span>
        <span className="font-light">.FLW</span>
        <span className="ml-2 font-normal text-[var(--color-text-muted)]">Esquemas</span>
      </span>
    </span>
  );
}
