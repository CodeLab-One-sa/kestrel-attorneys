// Kestrel symbol, rebuilt from the approved logo as mirrored straight-edged polygons.
export const SYMBOL_PATH = "M378.50 72.25 L349 34 L344.75 53.75 L242 14 L0 14 L197.25 101.75 L322 83 L336.50 101.50 L336.50 71.25 L366.25 187.75 L359.25 291.75 L378.50 304 L397.75 291.75 L390.75 187.75 L420.50 71.25 L420.50 101.50 L435 83 L559.75 101.75 L757 14 L515 14 L412.25 53.75 L408 34ZM378.50 0 L363 4.25 L352.25 15 L378.50 60 L404.75 15 L394 4.25ZM353.75 179.75 L315.50 263 L344.25 276 L359 193.25ZM398 193.25 L412.75 276 L441.50 263 L403.25 179.75ZM346.60 161.50 L272.60 239.60 L301.10 254.20 L349.40 170.40ZM407.60 170.40 L455.90 254.20 L484.40 239.60 L410.40 161.50Z";
export const SYMBOL_W = 757;
export const SYMBOL_H = 304;

export default function KestrelMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 757 304" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} fill="currentColor">
      {title ? <title>{title}</title> : null}
      <path d={SYMBOL_PATH} />
    </svg>
  );
}
