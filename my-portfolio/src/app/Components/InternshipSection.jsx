export default function InternshipSection() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-8 py-24 flex flex-col items-center">
      <div className="relative mb-16 self-start md:ml-24">
        <div className="bg-[#FEAE2C] p-2 absolute -inset-2 -rotate-2 z-0"></div>
        <h2 className="font-plus-jakarta font-extrabold text-4xl md:text-5xl text-[#021541] relative z-10 bg-[#FAE4CF] p-4">
          Internships that transformed<br />knowledge into experience.
        </h2>
      </div>

      <div className="flex flex-col gap-12 w-full max-w-4xl">
        {/* Internship 1 */}
        <div className="relative bg-white p-8 pb-12 shadow-md w-full md:w-3/4 self-start transform -rotate-1 border border-gray-100">
          <div className="absolute top-0 right-1/4 w-12 h-6 bg-[rgba(243,225,175,0.7)] shadow-sm rotate-3"></div>
          <h3 className="font-bricolage font-semibold text-3xl text-[#021541] mb-2">Company: KS Agile,<br/>Coimbatore</h3>
          <p className="font-plus-jakarta text-sm text-[#45464F] mb-4">Frontend Developer | Internship</p>
          <div className="w-full h-[1px] border-t border-dashed border-gray-300 mb-4"></div>
          <p className="font-plus-jakarta text-sm text-[#45464F]">
            Worked on frontend development for internal tooling. Contributed to building responsive layouts and interactive components.
          </p>
        </div>

        {/* Internship 2 */}
        <div className="relative bg-white p-8 shadow-md w-full md:w-3/4 self-end transform rotate-1 border border-gray-100">
          <div className="absolute -top-3 left-8 w-12 h-6 bg-[rgba(243,225,175,0.7)] shadow-sm -rotate-2"></div>
          <h3 className="font-bricolage font-semibold text-3xl text-[#021541] mb-2 text-right">Company: Lakshmi Life<br/>Sciences Private Limited</h3>
          <p className="font-plus-jakarta text-sm text-[#45464F] mb-4 text-right">Full Stack Developer | Internship</p>
          <div className="w-full h-[1px] border-t border-dashed border-gray-300 mb-4"></div>
          <p className="font-plus-jakarta text-sm text-[#45464F] text-right">
            Developed full-stack solutions using React, Node.js, and MSSQL. Optimized database queries and created secure RESTful APIs.
          </p>
        </div>
      </div>
    </section>
  );
}
