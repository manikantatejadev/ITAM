export default function ProgienceLogo({
  showSubtitle = true,
  size = 'md',
  variant = 'dark',
  className = '',
}) {
  const sizes = {
    sm: { box: 'w-9 h-9 p-1.5', title: 'text-lg', sub: 'text-[10px]' },
    md: { box: 'w-11 h-11 p-1.5', title: 'text-xl', sub: 'text-[11px]' },
    lg: { box: 'w-12 h-12 p-2', title: 'text-2xl', sub: 'text-xs' },
  };
  const cfg = sizes[size] || sizes.md;
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`${cfg.box} rounded-xl flex items-center justify-center shrink-0 ${isLight
          ? 'bg-slate-50 border border-slate-200 shadow-xs'
          : 'bg-white shadow-sm'
          }`}
      >
        <img
          src="/images/progience-icon.png"
          alt="Progience"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col">
        <span
          className={`${cfg.title} font-bold tracking-tight leading-none font-display ${isLight ? 'text-[#071739]' : 'text-white'
            }`}
        >
          Progience
        </span>
        {showSubtitle && (
          <span
            className={`${cfg.sub} uppercase tracking-[0.16em] font-semibold mt-1 ${isLight ? 'text-orange-600' : 'text-yellow-100/90'
              }`}
          >
            ITAM
          </span>
        )}
      </div>
    </div>
  );
}
