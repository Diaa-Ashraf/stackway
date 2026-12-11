import Image from 'next/image';

const cx = (...classes: Array<string | false | undefined>) => classes.filter(Boolean).join(' ');

interface ProjectDeviceShowcase3DProps {
  title: string;
  desktopImage?: string;
  mobileImages?: string[];
  logo?: string;
  accentColor?: string;
  variant?: 'stage' | 'card' | 'banner';
  priority?: boolean;
}

/**
 * Renders a 3D-angled Obsidian Carbon desktop frame paired with an overlapping
 * 3D mobile device frame when project screenshots are provided, falling back to logo/title.
 */
export function ProjectDeviceShowcase3D({
  title,
  desktopImage,
  mobileImages,
  logo,
  accentColor = '#D4AF37',
  variant = 'stage',
  priority = false,
}: ProjectDeviceShowcase3DProps) {
  const mobilePreview = mobileImages && mobileImages.length > 0 ? mobileImages[0] : undefined;

  if (!desktopImage) {
    return (
      <div className="relative z-10 flex items-center justify-center p-6 w-full h-full">
        {logo ? (
          <Image
            src={logo}
            alt={title}
            width={variant === 'banner' ? 586 : 320}
            height={variant === 'banner' ? 140 : 120}
            priority={priority}
            className="object-contain max-h-24 w-auto opacity-95 drop-shadow-[0_14px_34px_rgba(0,0,0,0.9)]"
          />
        ) : (
          <span
            className={cx(
              'font-heading font-black gold-metallic-text text-center',
              variant === 'card' ? 'text-xl' : 'text-3xl sm:text-4xl'
            )}
          >
            {title}
          </span>
        )}
      </div>
    );
  }

  const isCard = variant === 'card';
  const isBanner = variant === 'banner';

  return (
    <div
      className={cx(
        'relative z-10 w-full h-full flex items-center justify-center perspective-1200 select-none',
        isCard ? 'p-4 sm:p-5' : isBanner ? 'p-5 sm:p-8 lg:p-10' : 'p-4 sm:p-6'
      )}
    >
      {/* Subtle 3D Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-3 h-8 rounded-full blur-2xl opacity-55"
        style={{ background: accentColor }}
      />

      {/* 3D Composite Stage */}
      <div
        className={cx(
          'relative w-full flex items-center justify-center preserve-3d transition-transform duration-500 ease-out group-hover:scale-[1.02]',
          isBanner ? 'max-w-4xl' : isCard ? 'max-w-[92%]' : 'max-w-[500px]'
        )}
      >
        {/* Angled Obsidian Desktop Browser Monolith */}
        <div
          className={cx(
            'relative w-full rounded-xl overflow-hidden border border-white/15 bg-[#0A0A0C] shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_0_1px_rgba(212,175,55,0.2)] transition-transform duration-500',
            mobilePreview ? 'me-6 sm:me-10' : '',
            isCard
              ? '[transform:rotateY(-8deg)_rotateX(4deg)] group-hover:[transform:rotateY(-3deg)_rotateX(1deg)]'
              : '[transform:rotateY(-10deg)_rotateX(5deg)] group-hover:[transform:rotateY(-4deg)_rotateX(2deg)]'
          )}
        >
          {/* Obsidian Metallic Window Chrome */}
          <div className="flex items-center justify-between px-3 py-1.5 bg-[#121215] border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]/80" />
              <span className="w-2 h-2 rounded-full bg-white/25" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
            </div>
            <div className="h-1.5 w-16 sm:w-24 rounded-full bg-white/10" />
          </div>

          <div className={cx('relative w-full overflow-hidden bg-[#0E0E10]', isBanner ? 'aspect-[16/9]' : 'aspect-[16/10]')}>
            <Image
              src={desktopImage}
              alt={`${title} desktop preview`}
              fill
              priority={priority}
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
            />
          </div>
        </div>

        {/* Floating Overlapping 3D Mobile Frame */}
        {mobilePreview && (
          <div
            className={cx(
              'absolute end-1 sm:end-2 bottom-0 z-20 rounded-[1.15rem] p-1 sm:p-1.5 bg-gradient-to-b from-[#2A2A2F] via-[#121215] to-[#08080A] border border-[#D4AF37]/45 shadow-[0_22px_50px_rgba(0,0,0,0.92),0_0_24px_rgba(212,175,55,0.16)] transition-transform duration-500',
              isCard
                ? 'w-[24%] min-w-[66px] max-w-[92px] [transform:translateZ(30px)_rotateY(-12deg)_rotateX(3deg)] group-hover:[transform:translateZ(42px)_rotateY(-4deg)_rotateX(1deg)]'
                : isBanner
                  ? 'w-[18%] min-w-[92px] max-w-[148px] sm:end-6 [transform:translateZ(45px)_rotateY(-14deg)_rotateX(3deg)] group-hover:[transform:translateZ(56px)_rotateY(-5deg)_rotateX(1deg)]'
                  : 'w-[23%] min-w-[78px] max-w-[118px] [transform:translateZ(38px)_rotateY(-14deg)_rotateX(3deg)] group-hover:[transform:translateZ(50px)_rotateY(-5deg)_rotateX(1deg)]'
            )}
          >
            {/* Phone Notch */}
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/15" />
            <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[0.8rem] bg-[#070708]">
              <Image
                src={mobilePreview}
                alt={`${title} mobile preview`}
                fill
                priority={priority}
                className="object-cover object-top"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
