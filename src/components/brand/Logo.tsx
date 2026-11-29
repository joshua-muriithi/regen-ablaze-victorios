import React, { useState } from 'react';

export interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon-only' | 'mark-only' | 'compact' | 'stacked' | 'text-only';
  theme?: 'light' | 'dark' | 'auto';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  height?: number | string;
  camouflage?: boolean;
  onClick?: () => void;
  showSlogan?: boolean;
}

/**
 * Official ABLAZE Victorious Generation Brand Logo Component
 * Uses dedicated static image assets for light and dark browser themes:
 * - Light theme: /assets/ablaze-logo-light.png
 * - Dark theme: /assets/ablaze-logo.png
 */
const LIGHT_LOGO_SRC = '/assets/ablaze-logo-light.png';
const DARK_LOGO_SRC = '/assets/ablaze-logo.png';

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  height,
  theme = 'auto',
  camouflage = true,
  variant = 'full',
  onClick,
}) => {
  const [imageError, setImageError] = useState(false);

  // Generous, prominent sizing across breakpoints for high legibility
  const sizeClasses: Record<string, string> = {
    sm: 'h-10 sm:h-12',
    md: 'h-14 sm:h-16 lg:h-18',
    lg: 'h-20 sm:h-24 lg:h-28',
    xl: 'h-28 sm:h-36 lg:h-44',
    '2xl': 'h-40 sm:h-52 lg:h-64',
    '3xl': 'h-52 sm:h-64 lg:h-80',
  };

  const isEmblemOnly = variant === 'icon-only' || variant === 'mark-only';

  // Only apply dark container camouflage when rendering the standalone emblem on light backgrounds if requested
  const camouflageClasses =
    isEmblemOnly && camouflage
      ? theme === 'light'
        ? 'bg-[#141219] px-3.5 py-1.5 rounded-2xl border border-white/10 shadow-sm'
        : theme === 'dark'
        ? 'bg-transparent'
        : 'bg-[#141219] px-3.5 py-1.5 rounded-2xl border border-gray-800/40 shadow-sm dark:bg-transparent dark:border-transparent dark:p-0 dark:shadow-none'
      : 'bg-transparent';

  const imgStyle = height
    ? typeof height === 'number'
      ? { height: `${height}px` }
      : { height }
    : undefined;

  const sizeClass = height ? '' : sizeClasses[size] || sizeClasses.md;

  const baseImgClasses = `w-auto object-contain max-w-full mix-blend-normal transition-[height,transform] duration-300 ease-out ${sizeClass}`;

  // Light-theme asset (2000x1355) has surrounding white margin padding around its 1037x574 artwork.
  // Framing to [620..1680, 243..840] (1060x597) scales the visible logo to ~96% of the dark logo's height.
  const renderLightLogo = (visibilityClass = '') => (
    <div
      style={imgStyle}
      className={`relative overflow-hidden aspect-[1060/597] w-auto shrink-0 transition-[height,transform] duration-300 ease-out ${sizeClass} ${visibilityClass}`}
    >
      <img
        src={LIGHT_LOGO_SRC}
        alt="ABLAZE logo"
        onError={() => setImageError(true)}
        className="absolute max-w-none max-h-none w-[188.68%] h-[226.97%] -left-[58.49%] -top-[40.70%] pointer-events-none select-none mix-blend-multiply"
      />
    </div>
  );

  return (
    <div
      id="ablaze-official-logo"
      onClick={onClick}
      role={onClick ? 'button' : 'banner'}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`inline-flex items-center justify-center select-none transition-all ${camouflageClasses} ${
        onClick ? 'cursor-pointer hover:opacity-90 transition-opacity focus:outline-none' : ''
      } ${className}`}
    >
      {!imageError ? (
        isEmblemOnly ? (
          <img
            src="/assets/ablaze-emblem.png"
            alt="ABLAZE logo"
            style={imgStyle}
            onError={() => setImageError(true)}
            className={baseImgClasses}
          />
        ) : theme === 'light' ? (
          renderLightLogo()
        ) : theme === 'dark' ? (
          <img
            src={DARK_LOGO_SRC}
            alt="ABLAZE logo"
            style={imgStyle}
            onError={() => setImageError(true)}
            className={baseImgClasses}
          />
        ) : (
          <>
            {renderLightLogo('block dark:hidden')}
            <img
              src={DARK_LOGO_SRC}
              alt="ABLAZE logo"
              style={imgStyle}
              onError={() => setImageError(true)}
              className={`${baseImgClasses} hidden dark:block`}
            />
          </>
        )
      ) : (
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded bg-black text-white text-xs border border-red-500/40">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          <span>Asset: <code>public/assets/ablaze-logo.png</code></span>
        </div>
      )}
    </div>
  );
};

export const AblazeEmblem: React.FC<{
  size?: number;
  className?: string;
  theme?: 'light' | 'dark' | 'auto';
  camouflage?: boolean;
}> = ({ size = 52, className = '', camouflage = true, theme = 'auto' }) => {
  const [imageError, setImageError] = useState(false);

  const containerClasses = camouflage && theme === 'light'
    ? 'bg-[#141219] p-1 rounded-lg border border-white/10'
    : '';

  if (imageError) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded bg-black/80 text-white flex items-center justify-center text-[10px] p-1 border border-red-500/30 ${className}`}
      >
        Logo
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center justify-center shrink-0 ${containerClasses}`}>
      <img
        src="/assets/ablaze-emblem.png"
        alt="ABLAZE emblem"
        onError={() => setImageError(true)}
        style={{ height: size, width: 'auto' }}
        className={`object-contain shrink-0 ${className}`}
      />
    </div>
  );
};

export const AblazeFlameIcon = AblazeEmblem;
