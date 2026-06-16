"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = ["Projects", "Internship", "About", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState(null);

  return (
    <nav className="w-full px-8 py-6 z-50 sticky top-0">
      <div
        className="mx-auto max-w-7xl flex items-center justify-between rounded-2xl px-8 py-4"
        style={{ 
          background: "rgba(255, 243, 230, 0.6)",
          boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.25)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      >
        {/* Logo + Name */}
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center">
            <Image 
              src="/Image/HS.png"
              alt="Hariharan logo"
              width={60}
              height={60}
              className="object-contain"
            />
          </div>

          <span
            className="font-semibold text-2xl font-inter"
            style={{ color: "#1E2A5A" }}
          >
            HARIHARAN S
          </span>
        </div>

        {/* Nav Links */}
        <ul className="flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = active === link;
            return (
              <li key={link}>
                <Link
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setActive(link)}
                  className="relative text-base font-medium transition-all duration-200 select-none font-inter"
                  style={{
                    color: "#000000",
                  }}
                >
                  {link}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}