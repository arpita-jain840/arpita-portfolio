/**
 * Clean pill tag for light and dark surfaces.
 */
export function Tag({ children, variant = 'light', className = '' }) {
  const styles = {
    light: 'border-[#E3E1DC] bg-[#F4F2ED] text-[#20252B]',
    emerald: 'border-[#38B98A]/35 bg-[#38B98A]/10 text-[#1F7A58]',
    violet: 'border-[#9C82EA]/35 bg-[#9C82EA]/12 text-[#5E43B8]',
    dark: 'border-white/15 bg-white/[0.06] text-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide transition-colors ${
        styles[variant] || styles.light
      } ${className}`}
    >
      {children}
    </span>
  );
}
