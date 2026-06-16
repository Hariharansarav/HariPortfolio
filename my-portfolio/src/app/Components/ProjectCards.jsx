import Image from "next/image";

export function PolaroidCard({ title, description, tags, imagePlaceholderClass, className = "" }) {
  return (
    <div className={`relative bg-white p-4 pb-12 flex flex-col gap-4 border border-gray-200/50 shadow-md ${className}`}>
      {/* Masking Tape */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-[rgba(243,225,175,0.7)] shadow-[1px_1px_2px_rgba(0,0,0,0.1)] -rotate-3 z-10"></div>
      
      {/* Image Area */}
      <div className={`relative w-full aspect-[4/3] bg-gray-100 ${imagePlaceholderClass}`}>
        <Image src="/Image/audit_dashboard_1781537713865.png" alt="Audit Dashboard" fill className="object-cover" />
      </div>

      {/* Content Area */}
      <div className="flex flex-col gap-2">
        <h3 className="font-bricolage font-semibold text-xl text-[#021541]">{title}</h3>
        <p className="font-plus-jakarta text-sm text-[#45464F]">{description}</p>
        
        {/* Tags */}
        <div className="absolute -bottom-8 left-0 flex gap-2">
          {tags?.map((tag, i) => (
            <span key={i} className={`font-bricolage text-xs text-gray-500 ${i % 2 === 0 ? '-rotate-6' : 'rotate-3'}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RippedPaperCard({ title, description, tags, imagePlaceholderClass, className = "" }) {
  return (
    <div className={`relative bg-[#DEE8FF] shadow-md flex flex-col p-8 gap-6 torn-paper ${className}`}>
      <div className="flex flex-col gap-2">
        <h3 className="font-bricolage font-semibold text-2xl text-[#835500]">{title}</h3>
        <p className="font-plus-jakarta text-base text-[#45464F]">{description}</p>
      </div>
      <div className={`relative w-full aspect-video border-2 border-dashed border-[#C5C6D0] rounded opacity-90 ${imagePlaceholderClass}`}>
        <Image src="/Image/farming_app_1781537726745.png" alt="Farming App" fill className="object-cover" />
      </div>
    </div>
  );
}

export function PaperScrapCard({ title, description, tags, className = "" }) {
  return (
    <div className={`relative bg-[#FEF9C3] p-8 shadow-sm flex flex-col gap-6 border-l-4 border-[#835500] ${className}`}>
      <span className="font-plus-jakarta text-sm tracking-widest uppercase text-[#835500]">Business Website</span>
      <h3 className="font-plus-jakarta font-bold text-4xl text-[#633F00]">{title}</h3>
      <p className="font-plus-jakarta text-base text-[#633F00]">{description}</p>
      <div className="relative w-full aspect-video border border-[#633F00]/20 rounded overflow-hidden">
        <Image src="/Image/logistics_website_1781537738909.png" alt="Business Website" fill className="object-cover" />
      </div>
      <div className="border-t border-dashed border-[#633F00]/20 pt-6 flex gap-2">
        {tags?.map((tag, i) => (
          <span key={i} className="bg-white/50 border border-[#633F00]/10 px-2 py-1 rounded text-xs text-[#633F00]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
