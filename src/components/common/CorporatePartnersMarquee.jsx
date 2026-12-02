import React from 'react';
import { useData } from '../../context/DataContext';

export const corporatePartners = [
  {
    name: 'TATA Motors',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16 3C8.82 3 3 8.82 3 16s5.82 13 13 13 13-5.82 13-13S23.18 3 16 3zm0 2.4c5.85 0 10.6 4.75 10.6 10.6S21.85 26.6 16 26.6 5.4 21.85 5.4 16 10.15 5.4 16 5.4zm-6.2 5.2c.4 1.8 1.9 6.2 3.8 9.8h4.8c1.9-3.6 3.4-8 3.8-9.8-1.8-.5-4.2-.8-6.2-.8s-4.4.3-6.2.8zm3.6 2.1c.8-.1 1.7-.2 2.6-.2s1.8.1 2.6.2c-.6 1.8-1.5 4.3-2.6 6.5-1.1-2.2-2-4.7-2.6-6.5z" />
      </svg>
    )
  },
  {
    name: 'Barclays',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.5c-.8 0-1.5.7-1.5 1.5 0 .3.1.5.2.7L7 7.5l-4-1 2 4.5-3 2 4.5 1L7 19h10l.5-5 4.5-1-3-2 2-4.5-4 1-3.7-2.8c.1-.2.2-.4.2-.7 0-.8-.7-1.5-1.5-1.5zm0 4.5l2 2.5h-4l2-2.5zm-3 4h6l1.5 3h-9l1.5-3zm.5 4.5h5l.5 2h-6l.5-2z" />
      </svg>
    )
  },
  {
    name: 'HDFC Life',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M7 7h10v3h-3.5v4H17v3H7v-3h3.5v-4H7V7z" />
      </svg>
    )
  },
  {
    name: 'Cipla',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 6v12M6 12h12M8 8l8 8M8 16l8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Harvard Club',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L4 5v6c0 5.5 3.5 10.2 8 11 4.5-.8 8-5.5 8-11V5l-8-3zm-3 6h2v3h2V8h2v8h-2v-3h-2v3H9V8z" />
      </svg>
    )
  },
  {
    name: 'IndiGo Airlines',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="5" cy="16" r="1.5" />
        <circle cx="9" cy="14" r="1.5" />
        <circle cx="13" cy="12" r="1.5" />
        <circle cx="17" cy="10" r="1.5" />
        <circle cx="21" cy="8" r="1.5" />
        <circle cx="9" cy="18" r="1.5" />
        <circle cx="13" cy="16" r="1.5" />
        <circle cx="17" cy="14" r="1.5" />
        <circle cx="13" cy="20" r="1.5" />
        <circle cx="17" cy="18" r="1.5" />
      </svg>
    )
  },
  {
    name: 'HDFC ERGO',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M7 7h10v3h-3.5v4H17v3H7v-3h3.5v-4H7V7z" />
      </svg>
    )
  },
  {
    name: 'Absa Bank',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="sans-serif" fill="currentColor">a</text>
      </svg>
    )
  },
  {
    name: 'Ageas Federal',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.5 6.5L21 11l-5.5 4.5L17 22l-5-3.5L7 22l1.5-6.5L3 11l6.5-2.5L12 2z" />
      </svg>
    )
  },
  {
    name: 'Burns & McDonnell',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
        <path d="M7 7h4a2 2 0 010 4H7v6h5a2.5 2.5 0 000-5H7M15 7l2 5 2-5v10" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'Shardul Amarchand',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M6 8h12M4 14l2-6 2 6a2 2 0 01-4 0zm12 0l2-6 2 6a2 2 0 01-4 0zM9 21h6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'Tricolite',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 20h20L12 2zm0 4.5L18.5 18H5.5L12 6.5zm-1 4.5v3.5h2V11h-2zm0 4.5v1.5h2v-1.5h-2z" />
      </svg>
    )
  },
  {
    name: 'TATA AIG',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16 3C8.82 3 3 8.82 3 16s5.82 13 13 13 13-5.82 13-13S23.18 3 16 3zm0 2.4c5.85 0 10.6 4.75 10.6 10.6S21.85 26.6 16 26.6 5.4 21.85 5.4 16 10.15 5.4 16 5.4zm-6.2 5.2c.4 1.8 1.9 6.2 3.8 9.8h4.8c1.9-3.6 3.4-8 3.8-9.8-1.8-.5-4.2-.8-6.2-.8s-4.4.3-6.2.8zm3.6 2.1c.8-.1 1.7-.2 2.6-.2s1.8.1 2.6.2c-.6 1.8-1.5 4.3-2.6 6.5-1.1-2.2-2-4.7-2.6-6.5z" />
      </svg>
    )
  },
  {
    name: 'GE Capital',
    monogram: (
      <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M9.5 8.5C8 9.5 7.5 11 7.5 12.5c0 2 1.5 3.5 3.5 3.5 1.5 0 2.5-.8 3-1.8h-2.5v-1.2h4v.5c0 2.5-2 3.8-4.5 3.8-3 0-4.8-2-4.8-4.8 0-2.5 1.8-4.5 4.5-4.5 1.2 0 2.2.4 2.8 1l-.9.9c-.5-.5-1.1-.7-1.9-.7zm4 0h3.5v1.3H15v1.8h1.8v1.3H15v2h2.2v1.3h-3.7V8.5z" />
      </svg>
    )
  }
];

export default function CorporatePartnersMarquee({
  showHeader = true,
  title = "Trusted by Over 40+ Industry Titans",
  reversed = true
}) {
  const { getPageSection } = useData();
  const marqueeSec = getPageSection('global', 'partners_marquee');
  if (marqueeSec?.is_visible === false) return null;

  const displayTitle = marqueeSec?.title || title;
  const displaySubtitle = marqueeSec?.subtitle || 'Active across 16 Indian States & 9 Global Nations';
  const partnerList = marqueeSec?.extra_json?.items?.length
    ? marqueeSec.extra_json.items.map((item) => {
        const matched = corporatePartners.find(
          (p) => p.name.toLowerCase() === String(item.title || '').trim().toLowerCase()
        );
        return {
          name: item.title,
          monogram: matched ? matched.monogram : corporatePartners[0].monogram
        };
      })
    : corporatePartners;

  return (
    <div className="w-full">
      {showHeader && (
        <div className={`py-4 px-6 border-b flex items-center justify-between ${reversed
            ? 'bg-hq-yellow text-[#0A0A0A] border-hq-black/15 shadow-sm'
            : 'bg-[#0A0A0A] text-white border-white/10'
          }`}>
          <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full inline-block animate-pulse ${reversed ? 'bg-hq-black' : 'bg-hq-yellow'
                }`}></span>
              <span className={`font-display font-bold text-xs sm:text-sm uppercase tracking-widest ${reversed ? 'text-[#0A0A0A]' : 'text-hq-yellow'
                }`}>
                {displayTitle}
              </span>
            </div>
            <div className={`text-[15px] font-mono tracking-wider font-semibold ${reversed ? 'text-[#0A0A0A]/80' : 'text-white/60'
              }`}>
              {displaySubtitle}
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC CORPORATE PARTNERS INFINITE MARQUEE WITH MONOGRAM & TEXT LOGO OF IDENTICAL UNIFORM SIZE */}
      <div
        className={`w-full py-5 overflow-hidden relative shadow-inner ${reversed
            ? 'bg-[#0A0A0A] text-hq-yellow marquee-dark'
            : 'bg-hq-yellow text-[#0A0A0A]'
          }`}
        style={reversed ? { backgroundColor: '#0A0A0A', color: '#FFCC00' } : { backgroundColor: '#FFCC00', color: '#0A0A0A' }}
      >
        <div className={`absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r z-10 pointer-events-none ${reversed ? 'from-[#0A0A0A] to-transparent' : 'from-hq-yellow to-transparent'
          }`}></div>
        <div className={`absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l z-10 pointer-events-none ${reversed ? 'from-[#0A0A0A] to-transparent' : 'from-hq-yellow to-transparent'
          }`}></div>

        <div className="marquee-partners-track animate-marquee whitespace-nowrap inline-flex gap-10 md:gap-14 items-center px-4">
          {[...partnerList, ...partnerList].map((partner, idx) => (
            <div key={idx} className="inline-flex items-center gap-2.5 h-8 flex-shrink-0 group">
              <span
                className="flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                style={{ color: reversed ? '#FFCC00' : '#0A0A0A' }}
              >
                {partner.monogram}
              </span>
              <span
                className="font-display uppercase tracking-widest font-bold text-xs sm:text-sm md:text-base leading-none whitespace-nowrap"
                style={{ color: reversed ? '#FFCC00' : '#0A0A0A' }}
              >
                {partner.name}
              </span>
              <span
                className="marquee-partners-dot ml-8 md:ml-10 font-light"
                style={{ color: reversed ? 'rgba(255, 204, 0, 0.4)' : 'rgba(10, 10, 10, 0.4)' }}
              >•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

