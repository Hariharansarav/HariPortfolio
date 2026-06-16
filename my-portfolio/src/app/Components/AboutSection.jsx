import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full max-w-[1440px] mx-auto px-8 py-24 flex flex-col lg:flex-row items-center justify-between gap-16 mt-16">
      
      {/* Left Column: Text and Skill Columns */}
      <div className="flex-1 flex flex-col z-10 w-full lg:max-w-3xl">
        
        {/* Top Tag */}
        <div className="relative mb-6 inline-flex">
          <div className="bg-[#FEF9C3] px-4 py-1 rotate-2 shadow-sm border border-[#F59E0B]/20">
            <span className="font-inter font-bold text-xs tracking-widest text-[#1E2A5A] uppercase">DESIGN FOR LIFE</span>
          </div>
          {/* Decorative Arrow SVG */}
          <svg className="absolute -right-8 top-2 w-8 h-8 opacity-60" viewBox="0 0 24 24" fill="none" stroke="#1E2A5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12c4-4 8-4 14 0" />
            <path d="M15 8l4 4-4 4" />
          </svg>
        </div>

        {/* Heading */}
        <h2 className="font-poppins font-bold text-5xl md:text-[56px] text-[#1E2A5A] leading-tight mb-8">
          Designing solutions.<br />
          Building <span className="relative font-kalam font-normal text-[#F59E0B]">
            impact
            {/* Swoosh SVG */}
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 15" preserveAspectRatio="none">
              <path d="M0,10 Q50,0 100,10" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
        </h2>

        {/* Paragraph */}
        <p className="font-inter text-lg md:text-xl text-[#45464F] mb-12 max-w-2xl leading-relaxed">
          I'm a UI/UX Designer and Full Stack Developer who enjoys turning complex problems into simple, intuitive, and meaningful digital experiences. I focus on creating clean interfaces and building scalable solutions that make a real impact.
        </p>

        {/* Skill Icons Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Skill 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFE8D6] flex items-center justify-center mb-4 border border-[#F59E0B]/30 shadow-sm">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E2A5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2v1"/><path d="M12 7a5 5 0 0 0-5 5c0 2 1.5 3 2 5v3h6v-3c.5-2 2-3 2-5a5 5 0 0 0-5-5Z"/></svg>
            </div>
            <h4 className="font-inter font-bold text-sm text-[#1E2A5A] mb-2">Problem Solver</h4>
            <p className="font-inter text-xs text-[#45464F]">I break down complex problems and craft effective solutions.</p>
          </div>
          
          {/* Skill 2 */}
          <div className="flex flex-col items-center text-center relative">
            <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-dashed bg-gray-300 hidden md:block"></div>
            <div className="w-16 h-16 rounded-full bg-[#FFE8D6] flex items-center justify-center mb-4 border border-[#F59E0B]/30 shadow-sm">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E2A5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
            </div>
            <h4 className="font-inter font-bold text-sm text-[#1E2A5A] mb-2">UI/UX Focused</h4>
            <p className="font-inter text-xs text-[#45464F]">Designing intuitive, accessible and delightful user experiences.</p>
          </div>

          {/* Skill 3 */}
          <div className="flex flex-col items-center text-center relative">
            <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-dashed bg-gray-300 hidden md:block"></div>
            <div className="w-16 h-16 rounded-full bg-[#FFE8D6] flex items-center justify-center mb-4 border border-[#F59E0B]/30 shadow-sm">
               <span className="font-inter font-bold text-[#1E2A5A] text-xl">&lt;/&gt;</span>
            </div>
            <h4 className="font-inter font-bold text-sm text-[#1E2A5A] mb-2">Full Stack Builder</h4>
            <p className="font-inter text-xs text-[#45464F]">From frontend to backend, I build scalable and efficient applications.</p>
          </div>

          {/* Skill 4 */}
          <div className="flex flex-col items-center text-center relative">
             <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-dashed bg-gray-300 hidden md:block"></div>
            <div className="w-16 h-16 rounded-full bg-[#FFE8D6] flex items-center justify-center mb-4 border border-[#F59E0B]/30 shadow-sm">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E2A5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>
            </div>
            <h4 className="font-inter font-bold text-sm text-[#1E2A5A] mb-2">Impact Driven</h4>
            <p className="font-inter text-xs text-[#45464F]">I build products that solve real problems and create value.</p>
          </div>
        </div>
      </div>

      {/* Right Column: Photos and Notes */}
      <div className="flex-1 relative w-full flex justify-center lg:justify-end items-center mt-16 lg:mt-0 pt-12">
        
        {/* Torn Paper Photo Frame */}
        <div className="relative bg-[#FFF9E6] p-6 pb-20 shadow-lg rotate-2 w-[350px] max-w-full">
          {/* Masking tape top left */}
          <div className="absolute -top-4 -left-4 w-16 h-6 bg-[rgba(243,225,175,0.8)] shadow-sm -rotate-[15deg] z-20"></div>
          {/* Masking tape bottom right */}
          <div className="absolute -bottom-4 -right-4 w-16 h-6 bg-[rgba(243,225,175,0.8)] shadow-sm -rotate-[35deg] z-20"></div>
          
          <div className="relative w-full aspect-square bg-gray-200">
             <Image src="/Image/HS.png" alt="Hariharan" fill className="object-cover" />
          </div>
          
          {/* Torn edge effect at bottom */}
          <div className="absolute bottom-0 left-0 w-full h-6 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMCIgaGVpZ2h0PSIxMCI+PHBhdGggZD0iTTAgMTBsNS01IDUgNSA1LTUgNSA1IDUtNSA1IDVWMHgtMzB6IiBmaWxsPSIjRkFFNENGIi8+PC9zdmc+')] bg-repeat-x rotate-180"></div>
        </div>

        {/* Pinned Note */}
        <div className="absolute -right-8 top-0 md:-top-12 z-30 w-56 h-56 bg-[#FEF9C3] p-6 shadow-xl -rotate-[5deg] flex flex-col justify-between">
          {/* Paperclip */}
          <div className="absolute -top-6 left-6 w-4 h-12 border-2 border-gray-400 rounded-full bg-transparent"></div>
          
          <div className="flex justify-between items-start mt-2">
            <span className="font-kalam font-bold text-lg text-[#1E2A5A]">Snapshot</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>

          <p className="font-kalam font-medium text-sm text-[#1E2A5A] leading-relaxed">
            <span className="text-xl text-[#F59E0B]">"</span>
            UI/UX + Full Stack Focused on clarity, performance, and meaningful impact.
            <span className="text-xl text-[#F59E0B]">"</span>
          </p>
        </div>

      </div>

      {/* Decorative Paper Airplane */}
      <div className="absolute -bottom-16 left-[10%] opacity-80 z-0 hidden md:block">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#1E2A5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </div>

    </section>
  );
}
