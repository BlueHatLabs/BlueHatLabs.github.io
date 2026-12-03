export function SiteIcon({ glyph, className = "" }) {
  return <span aria-hidden="true" className={`retro-icon ${className}`}>{glyph}</span>;
}
