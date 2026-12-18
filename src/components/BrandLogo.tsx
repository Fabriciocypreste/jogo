import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <div
        className="rounded-xl flex items-center justify-center border border-white/25"
        style={{
          width: compact ? 30 : 36,
          height: compact ? 30 : 36,
          background:
            'linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -6px rgba(0,0,0,0.6)',
        }}
      >
        <svg
          width={compact ? 18 : 22}
          height={compact ? 18 : 22}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4.5 5L12.1 12L4.5 19"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 5L11.9 12L19.5 19"
            stroke="var(--xp-accent-bright)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 2.5V5.2M12 18.8V21.5"
            stroke="var(--xp-accent-bright)"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.8"
          />
        </svg>
      </div>
      <div className="flex items-baseline gap-1.5 leading-none">
        <span
          className="font-display font-extrabold tracking-[0.15em] text-white"
          style={{ fontSize: compact ? '1.02rem' : '1.22rem' }}
        >
          X
        </span>
        <span
          className="font-display font-semibold tracking-[0.24em]"
          style={{
            fontSize: compact ? '0.88rem' : '1.02rem',
            color: 'var(--xp-accent-bright)',
          }}
        >
          PLUS
        </span>
      </div>
    </div>
  );
};
