import React from 'react';

const marqueeItems = [
  'OpenMRS Core',
  'GSSoC #434',
  'NSoC #7 Kernel',
  'Oracle Agentic AI',
  'AWS Lambda',
  'FastAPI',
  'Model Context Protocol',
  'React 19',
  'Docker',
  'Qdrant',
  'PostgreSQL',
  'TypeScript',
];

export const TechMarquee: React.FC = () => {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-label="Core Technologies & Programs"
      className="relative bg-[#FAF9F6] border-b border-[#E3E0D9] py-4 overflow-hidden marquee-wrap select-none"
    >
      {/* Left & Right edge fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAF9F6] to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAF9F6] to-transparent z-10"
        aria-hidden="true"
      />

      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center flex-shrink-0">
            <span className="px-5 sm:px-7 text-xs sm:text-[13px] font-mono tracking-wide text-[#525866] hover:text-[#202124] transition-colors whitespace-nowrap">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#7895B2]/70 flex-shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};
