import React from 'react';

type SectionTagProps = {
  children: React.ReactNode;
  tone?: 'gold' | 'blue' | 'light';
  className?: string;
};

export const SectionTag: React.FC<SectionTagProps> = ({ children, tone = 'gold', className = '' }) => {
  const toneClass =
    tone === 'blue'
      ? 'bg-[#d7e5ff] text-[#1434a4]'
      : tone === 'light'
        ? 'bg-white/88 text-charcoal'
        : 'bg-[#f7e7b8] text-[#7a5200]';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] ${toneClass} ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-current opacity-70" />
      {children}
    </span>
  );
};

type SectionHeadingProps = {
  tag?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'gold' | 'blue' | 'light';
  className?: string;
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  tag,
  title,
  description,
  align = 'left',
  tone = 'gold',
  className = '',
}) => (
  <div className={`${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
    {tag ? <SectionTag tone={tone} className={align === 'center' ? 'justify-center' : ''}>{tag}</SectionTag> : null}
    <h2 className="mt-5 font-display text-4xl leading-[0.95] text-charcoal sm:text-5xl lg:text-6xl dark:text-white">
      {title}
    </h2>
    {description ? (
      <p className={`mt-5 max-w-2xl text-base leading-7 text-charcoal/72 dark:text-cream/82 ${align === 'center' ? 'mx-auto' : ''}`}>
        {description}
      </p>
    ) : null}
  </div>
);

type SurfaceCardProps = {
  children: React.ReactNode;
  className?: string;
};

export const SurfaceCard: React.FC<SurfaceCardProps> = ({ children, className = '' }) => (
  <div className={`rounded-[28px] border border-charcoal/10 bg-white shadow-[0_22px_60px_rgba(3,7,24,0.1)] dark:border-white/12 dark:bg-surface-dark ${className}`}>
    {children}
  </div>
);

type MetricCardProps = {
  value: string;
  label: string;
  accent?: string;
};

export const MetricCard: React.FC<MetricCardProps> = ({ value, label, accent = 'text-primary' }) => (
  <SurfaceCard className="p-5">
    <div className={`font-display text-4xl ${accent}`}>{value}</div>
    <p className="mt-2 text-sm uppercase tracking-[0.22em] text-charcoal/65 dark:text-cream/72">{label}</p>
  </SurfaceCard>
);

export const DotPattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`pointer-events-none absolute inset-0 opacity-50 ${className}`}
    style={{
      backgroundImage:
        'radial-gradient(circle at 1px 1px, rgba(3,7,24,0.14) 1px, transparent 0)',
      backgroundSize: '24px 24px',
    }}
  />
);

export const AccentOrbs: React.FC = () => (
  <>
    <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-[#dae6ff] blur-3xl" />
    <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
    <div className="pointer-events-none absolute bottom-10 left-1/3 h-52 w-52 rounded-full bg-[#d7f2e3] blur-3xl" />
  </>
);
