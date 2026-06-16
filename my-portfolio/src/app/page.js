import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import AboutSection from "./Components/AboutSection";
import StickyNote from "./Components/StickyNote";
import { PolaroidCard, RippedPaperCard, PaperScrapCard } from "./Components/ProjectCards";
import InternshipSection from "./Components/InternshipSection";
import ContactSection from "./Components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col items-center overflow-hidden">
      <Navbar />
      
      {/* Dashed background lines (simplified CSS approach) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
          <path d="M 100 200 Q 300 400 800 300 T 1400 600" fill="transparent" stroke="var(--color-scrap-dark)" strokeWidth="2" strokeDasharray="10, 10" />
          <path d="M 0 1000 Q 500 800 1000 1200 T 1500 1800" fill="transparent" stroke="var(--color-scrap-dark)" strokeWidth="2" strokeDasharray="10, 10" />
          <path d="M 100 3000 Q 800 3200 1200 2800 T 1600 3400" fill="transparent" stroke="var(--color-scrap-dark)" strokeWidth="2" strokeDasharray="10, 10" />
        </svg>
      </div>

      <HeroSection />
      
      <AboutSection />

      {/* Projects Section */}
      <section id="projects" className="relative w-full max-w-7xl mx-auto px-8 py-24 mt-24">
        <h2 className="font-poppins font-bold text-5xl text-[#1E2A5A] mb-16 inline-block relative -rotate-2">
          From pixels to<br />powerful products.
          <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#F59E0B]"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative">
          <PolaroidCard 
            title="Audit Management System" 
            description="A full-stack Audit Management System built to streamline audit workflows, observation tracking, and reporting through secure REST APIs and MSSQL integration."
            tags={["#ReactJS", "#NodeJS", "#ExpressJS", "#MSSQL"]}
            className="md:mt-12"
          />
          
          <RippedPaperCard 
            title="Smart Tribal Farming" 
            description="Empowering tribal communities through accessible and impactful digital solutions."
            className="md:mt-48"
          />

          <PaperScrapCard 
            title="Business Website" 
            description="A responsive corporate website designed to showcase logistics services and help customers connect with the company seamlessly."
            tags={["HTML5", "CSS", "Javascript"]}
            className="md:-mt-24"
          />
        </div>
        
        <div className="w-full flex justify-center mt-24">
           <h3 className="font-poppins font-semibold text-2xl text-[#1E2A5A] relative">
            Let's build your next big <span className="text-[#F59E0B]">impact</span>.
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#F59E0B] rotate-3"></div>
           </h3>
        </div>
      </section>

      {/* Internships Section */}
      <div id="internship" className="w-full">
        <InternshipSection />
      </div>

      {/* Contact Section */}
      <div id="contact" className="w-full">
        <ContactSection />
      </div>
    </main>
  );
}
