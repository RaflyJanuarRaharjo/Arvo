export function ArvoMark({ size = 26, className = "", color = "currentColor" }: { size?: number; className?: string; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden className={className}>
      <path fill={color} d="M11.4214 2.67356C12.0972 1.49133 13.802 1.49147 14.4776 2.67381L24.3946 20.0287C25.0651 21.2021 24.2179 22.662 22.8664 22.662L20.1381 22.662C19.5036 22.662 18.9182 22.3205 18.6059 21.7681L10.0991 6.71905C9.79376 6.17896 9.79535 5.51804 10.1032 4.97943L11.4214 2.67356Z" />
      <path fill={color} d="M3.24362 17.3743C3.56294 16.8332 4.14646 16.5034 4.77471 16.5088L12.8647 16.5792C14.1866 16.5907 15.0245 18.001 14.4024 19.1675L12.9245 21.9386C12.6186 22.5121 12.0215 22.8704 11.3715 22.8704H3.08247C1.72008 22.8704 0.874234 21.3891 1.56668 20.2158L3.24362 17.3743Z" />
    </svg>
  );
}

export function ArvoLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-zinc-50 ${className}`}>
      <ArvoMark size={28} className="text-zinc-300" />
      <span className="text-2xl">Arvo</span>
    </span>
  );
}
