import { TECH, brandVars, techKey } from '../../data/techIcons';

/** Inline SVG brand glyph (24×24 Simple Icons path). */
export function TechIcon({ name, size = 14, className }) {
  const icon = TECH[name];
  if (!icon) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}

/** A tech tag tinted in the technology's brand colour (contrast-checked per theme). */
export default function TechTag({ label, core = false, as: Tag = 'li' }) {
  const key = techKey(label);
  const extra = core ? ' tag-core' : '';
  if (!key) {
    return <Tag className={`tag${extra}`}>{label}</Tag>;
  }
  return (
    <Tag className={`tag tag-brand${extra}`} style={brandVars(TECH[key].tagHex ?? TECH[key].hex)}>
      <TechIcon name={key} size={12} />
      {label}
      {core && <span className="visually-hidden"> (used in production)</span>}
    </Tag>
  );
}
