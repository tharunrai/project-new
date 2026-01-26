'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';

export function Header() {
  const [showAboutDropdown, setShowAboutDropdown] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-[#0c0c0e] border-b border-white relative z-50">
      <div className="max-w-[1252px] mx-auto h-[101px] relative">
        {/* Logo */}
        <Link href="/" className="absolute h-[70px] left-[33px] top-[15px] w-[286px]">
          <Image 
            src="/assets/images/logo.png" 
            alt="Team Challengers" 
            fill
            className="object-cover"
            priority
          />
        </Link>

        {/* Line under header */}
        <div className="absolute h-0 left-0 top-[100px] w-[1252px]">
          <div className="absolute inset-[-2px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1252 2">
              <line stroke="white" strokeWidth="2" x2="1252" y1="1" y2="1" />
            </svg>
          </div>
        </div>

        {/* Navigation */}
        <Link 
          href="/" 
          className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[381.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[79px] ${pathname === '/' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
        >
          HOME
        </Link>

        {/* HOME Active Indicator */}
        {pathname === '/' && (
          <div className="absolute bg-[#004a9a] h-[30px] left-[335px] rounded-[5px] top-[58px] w-[94px]" />
        )}

        {/* ABOUT US with Dropdown */}
        <div 
          className="absolute left-[430px] top-[50px] w-[180px]"
          onMouseEnter={() => setShowAboutDropdown(true)}
          onMouseLeave={() => setShowAboutDropdown(false)}
        >
          <button className="css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[81px] not-italic text-[20px] text-center text-white top-[11px] translate-x-[-50%] w-[134px] absolute">
            ABOUT US
          </button>
          <div className="absolute left-[141px] size-[14px] top-[16px]">
            <Image 
              src="/assets/images/dropdown-arrow.png" 
              alt="" 
              width={14}
              height={14}
              className="object-cover"
            />
          </div>

          {/* Active Indicator for About */}
          {(pathname === '/about' || pathname === '/team' || pathname === '/achievements') && (
            <div className="absolute bg-[#004a9a] h-[30px] left-[7px] rounded-[5px] top-[8px] w-[161px]" />
          )}

          {/* Dropdown Menu */}
          {showAboutDropdown && (
            <div className="absolute top-[50px] left-0 bg-[#0c0c0e] border border-white rounded-[10px] py-2 w-[180px] shadow-lg">
              <Link 
                href="/about" 
                className="block px-4 py-2 text-white hover:bg-[#004a9a] transition-colors text-[16px]"
              >
                About Us
              </Link>
              <Link 
                href="/team" 
                className="block px-4 py-2 text-white hover:bg-[#004a9a] transition-colors text-[16px]"
              >
                Our Team
              </Link>
              <Link 
                href="/achievements" 
                className="block px-4 py-2 text-white hover:bg-[#004a9a] transition-colors text-[16px]"
              >
                Achievements
              </Link>
            </div>
          )}
        </div>

        {/* PROJECTS */}
        <Link 
          href="/projects" 
          className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[706.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[127px] ${pathname === '/projects' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
        >
          PROJECTS
        </Link>

        {/* PROJECTS Active Indicator */}
        {pathname === '/projects' && (
          <div className="absolute bg-[#004a9a] h-[30px] left-[636px] rounded-[5px] top-[58px] w-[142px]" />
        )}

        {/* SPONSORS */}
        <Link 
          href="/sponsors" 
          className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[864.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[135px] ${pathname === '/sponsors' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
        >
          SPONSORS
        </Link>

        {/* SPONSORS Active Indicator */}
        {pathname === '/sponsors' && (
          <div className="absolute bg-[#004a9a] h-[30px] left-[790px] rounded-[5px] top-[58px] w-[150px]" />
        )}

        {/* EVENTS */}
        <Link 
          href="/events" 
          className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[1009.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[99px] ${pathname === '/events' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
        >
          EVENTS
        </Link>

        {/* EVENTS Active Indicator */}
        {pathname === '/events' && (
          <div className="absolute bg-[#004a9a] h-[30px] left-[954px] rounded-[5px] top-[58px] w-[112px]" />
        )}

        {/* CONTACT */}
        <Link 
          href="/contact" 
          className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[1149.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[119px] ${pathname === '/contact' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
        >
          CONTACT
        </Link>

        {/* CONTACT Active Indicator */}
        {pathname === '/contact' && (
          <div className="absolute bg-[#004a9a] h-[30px] left-[1084px] rounded-[5px] top-[58px] w-[132px]" />
        )}
      </div>
    </header>
  );
}
