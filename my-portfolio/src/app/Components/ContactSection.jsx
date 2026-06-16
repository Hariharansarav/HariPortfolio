"use client";

export default function ContactSection() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-8 py-24 flex flex-col items-center pb-48">
      <div className="mb-16 text-center">
        <h2 className="font-poppins font-bold text-5xl text-[#1E2A5A] mb-2 flex items-center justify-center gap-4">
          Say <span className="bg-[#FEAE2C] px-4 py-1 -rotate-3 inline-block shadow-sm">Hello!!</span>
        </h2>
        <p className="font-inter text-sm text-[#45464F] tracking-widest mt-4">
          LET'S DISCUSS YOUR PROJECT AND MAKE IT HAPPEN
        </p>
      </div>

      <div className="relative bg-white w-full max-w-lg p-8 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 rotate-1">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-[rgba(243,225,175,0.8)] shadow-sm rotate-2"></div>
        
        <h3 className="font-poppins font-semibold text-2xl text-[#1E2A5A] mb-8">Contact Form</h3>
        
        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-2">
            <label className="font-inter text-sm text-[#45464F]">Name</label>
            <input 
              type="text" 
              className="border-b-2 border-gray-200 focus:border-[#F59E0B] outline-none py-2 bg-transparent transition-colors font-inter text-[#1E2A5A]"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="font-inter text-sm text-[#45464F]">Email Address</label>
            <input 
              type="email" 
              className="border-b-2 border-gray-200 focus:border-[#F59E0B] outline-none py-2 bg-transparent transition-colors font-inter text-[#1E2A5A]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-inter text-sm text-[#45464F]">Message</label>
            <textarea 
              rows="4"
              className="border-b-2 border-gray-200 focus:border-[#F59E0B] outline-none py-2 bg-transparent transition-colors resize-none font-inter text-[#1E2A5A]"
            ></textarea>
          </div>

          <button 
            type="submit"
            className="self-end bg-[#021541] text-white px-8 py-3 rounded mt-4 font-inter font-medium hover:bg-opacity-90 transition-opacity shadow-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
