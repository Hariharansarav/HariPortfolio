import Image from "next/image";
import StickyNote from "./StickyNote";

export default function HeroSection() {
  return (
    <section className="relative w-full max-w-[1440px] mx-auto px-8 pt-16 pb-24 flex flex-col lg:flex-row items-start justify-between gap-12 mt-8">
      
      {/* Left Text & Notes Column */}
      <div className="flex-1 flex flex-col space-y-12 z-10 w-full lg:max-w-2xl">
        
        {/* Headings */}
        <div className="space-y-6">
          <h1 className="font-poppins font-bold text-5xl md:text-[64px] text-[#1E2A5A] leading-tight flex flex-wrap items-center gap-x-4">
            UI/UX 
            <span className="relative font-kalam font-normal text-[#F59E0B] -rotate-2">
              Designer
              {/* Swoosh SVG approximation */}
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 15" preserveAspectRatio="none">
                <path d="M0,10 Q50,0 100,10" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
                <path d="M5,15 Q50,5 95,15" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span> 
            &<br />
            Full Stack Developer
          </h1>
          <p className="font-inter font-medium text-xl md:text-[22px] text-[#1E2A5A] opacity-90 max-w-xl leading-relaxed">
            Turning ideas into interfaces and interfaces into real products.
          </p>
        </div>

        {/* 3 Hanging Notes */}
        <div className="flex gap-4 md:gap-8 flex-wrap pt-4">
          <StickyNote 
            title="Resume" 
            subtitle="See my work, skills, and experience." 
            className="bg-[#FFF7CC] !p-3" 
            rotation="-rotate-[8deg]" 
            size="w-[140px] h-[150px]"
          />
          <StickyNote 
            title="Projects" 
            subtitle="Design. Build. Deliver." 
            className="bg-[#FFF7CC] !p-3 mt-4" 
            rotation="rotate-[4deg]" 
            size="w-[140px] h-[150px]"
          />
          <StickyNote 
            title="Internship" 
            subtitle="Built. Tested. Delivered." 
            className="bg-[#FFF7CC] !p-3" 
            rotation="-rotate-[5deg]" 
            size="w-[140px] h-[150px]"
          />
        </div>
      </div>

      {/* Right Decor / Blackboard Column */}
      <div className="flex-1 relative w-full lg:w-auto flex justify-center lg:justify-end items-center mt-12 lg:mt-0">
        
        {/* Blackboard Frame */}
        <div className="relative w-full max-w-[650px] aspect-[4/3] bg-[#2A2B2A] border-[16px] border-[#8C5E35] rounded shadow-2xl flex flex-col justify-center items-center p-8 overflow-hidden z-20">
          {/* Inner chalk dust texture (simulated with shadow) */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(255,255,255,0.05)] pointer-events-none"></div>
          
          {/* Dashed chalk lines background */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" preserveAspectRatio="none">
             <path d="M 150 100 Q 300 50 450 100 T 700 200" fill="transparent" stroke="white" strokeWidth="2" strokeDasharray="6, 6" />
             <path d="M 100 250 Q 250 300 400 200 T 650 300" fill="transparent" stroke="white" strokeWidth="2" strokeDasharray="6, 6" />
          </svg>

          {/* Sticky Notes on Board */}
          <div className="grid grid-cols-3 gap-6 relative z-10 w-full h-full">
            {/* Top Row */}
            <div className="flex justify-center items-center"><StickyNote title="UX Research" rotation="-rotate-3" size="w-28 h-28" className="bg-[#FFF7CC]" /></div>
            <div className="flex justify-center items-center"><StickyNote title="UI DESIGN" rotation="rotate-2" size="w-28 h-28" className="bg-white" /></div>
            <div className="flex justify-center items-center"><StickyNote title="Prototype" rotation="-rotate-6" size="w-28 h-28" className="bg-[#FFF7CC]" /></div>
            
            {/* Bottom Row */}
            <div className="flex justify-center items-center"><StickyNote title="Testing" rotation="rotate-6" size="w-28 h-28" className="bg-[#FFF7CC]" /></div>
            <div className="flex justify-center items-center"><StickyNote title="Backend Development" rotation="-rotate-2" size="w-28 h-28" className="bg-[#FFF7CC]" /></div>
            <div className="flex justify-center items-center"><StickyNote title="Frontend Development" rotation="rotate-3" size="w-28 h-28" className="bg-white" /></div>
          </div>
        </div>

        {/* 3D Character (Placeholder for now, using a generic image div since I don't have the exact 3D render) */}
        <div className="absolute -right-12 bottom-0 w-48 h-64 z-30 pointer-events-none">
          <Image src="/Image/HS.png" alt="Character" fill className="object-contain object-bottom" />
        </div>
      </div>

      {/* Decorative Bottom Elements */}
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
         <div className="relative bg-[#F2E6B3] px-6 py-4 rounded shadow-md flex flex-col items-center justify-center rotate-2">
            <span className="w-8 h-8 rounded-full border-2 border-[#1E2A5A] flex items-center justify-center mb-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E2A5A" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
            </span>
            <span className="font-poppins font-semibold text-xs text-[#1E2A5A]">Follow the<br/>Flow</span>
         </div>
      </div>

      {/* Paper Airplane (SVG) */}
      <div className="absolute -bottom-8 right-[15%] opacity-80 z-0">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#1E2A5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </div>

    </section>
  );
}

