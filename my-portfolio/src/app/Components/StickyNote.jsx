export default function StickyNote({ title, subtitle, className = "", rotation = "-rotate-6", size = "w-32 h-32" }) {
  return (
    <div 
      className={`relative bg-[#FFF7CC] flex flex-col justify-center items-center p-4 shadow-[0px_8px_20px_rgba(0,0,0,0.15)] ${size} ${rotation} ${className}`}
      style={{
        transform: "matrix(1, -0.1, 0.08, 1, 0, 0)", // Adds a slight skew for realism
      }}
    >
      {/* Decorative tape or pin can be added here if needed */}
      <h3 className="font-kalam font-bold text-[18px] text-[#1E2A5A] text-center -rotate-[4deg]">
        {title}
      </h3>
      {subtitle && (
        <>
          <div className="w-12 h-1 border-b-2 border-[#F59E0B] my-1 -rotate-[4deg]"></div>
          <p className="font-kalam font-bold text-[10px] text-[#1E2A5A] text-center -rotate-[4deg] leading-tight mt-1">
            {subtitle}
          </p>
        </>
      )}
    </div>
  );
}
