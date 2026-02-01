// 'use client';

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { useState } from 'react';
// import Image from 'next/image';

// export function Header() {
//   const [showAboutDropdown, setShowAboutDropdown] = useState(false);
//   const pathname = usePathname();

//   return (
//     <header className="bg-[#0c0c0e] border-b border-white relative z-50">
//       <div className="max-w-[1252px] mx-auto h-[101px] relative">
//         {/* Logo */}
//         <Link href="/" className="absolute h-[70px] left-[33px] top-[15px] w-[286px]">
//           <Image 
//             src="/assets/images/logo.png" 
//             alt="Team Challengers" 
//             fill
//             className="object-cover"
//             priority
//           />
//         </Link>

//         {/* Line under header */}
//         <div className="absolute h-0 left-0 top-[100px] w-[1252px]">
//           <div className="absolute inset-[-2px_0_0_0]">
//             <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1252 2">
//               <line stroke="white" strokeWidth="2" x2="1252" y1="1" y2="1" />
//             </svg>
//           </div>
//         </div>

//         {/* Navigation */}
//         <Link 
//           href="/" 
//           className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[381.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[79px] ${pathname === '/' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
//         >
//           HOME
//         </Link>

//         {/* HOME Active Indicator */}
//         {pathname === '/' && (
//           <div className="absolute bg-[#004a9a] h-[30px] left-[335px] rounded-[5px] top-[58px] w-[94px]" />
//         )}

//         {/* ABOUT US with Dropdown */}
//         <div 
//           className="absolute left-[430px] top-[50px] w-[180px]"
//           onMouseEnter={() => setShowAboutDropdown(true)}
//           onMouseLeave={() => setShowAboutDropdown(false)}
//         >
//           <button className="css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[81px] not-italic text-[20px] text-center text-white top-[11px] translate-x-[-50%] w-[134px] absolute">
//             ABOUT US
//           </button>
//           <div className="absolute left-[141px] size-[14px] top-[16px]">
//             <Image 
//               src="/assets/images/dropdown-arrow.png" 
//               alt="" 
//               width={14}
//               height={14}
//               className="object-cover"
//             />
//           </div>

//           {/* Active Indicator for About */}
//           {(pathname === '/about' || pathname === '/team' || pathname === '/achievements') && (
//             <div className="absolute bg-[#004a9a] h-[30px] left-[7px] rounded-[5px] top-[8px] w-[161px]" />
//           )}

//           {/* Dropdown Menu */}
//           {showAboutDropdown && (
//             <div className="absolute top-[50px] left-0 bg-[#0c0c0e] border border-white rounded-[10px] py-2 w-[180px] shadow-lg">
//               <Link 
//                 href="/about" 
//                 className="block px-4 py-2 text-white hover:bg-[#004a9a] transition-colors text-[16px]"
//               >
//                 About Us
//               </Link>
//               <Link 
//                 href="/team" 
//                 className="block px-4 py-2 text-white hover:bg-[#004a9a] transition-colors text-[16px]"
//               >
//                 Our Team
//               </Link>
//               <Link 
//                 href="/achievements" 
//                 className="block px-4 py-2 text-white hover:bg-[#004a9a] transition-colors text-[16px]"
//               >
//                 Achievements
//               </Link>
//             </div>
//           )}
//         </div>

//         {/* PROJECTS */}
//         <Link 
//           href="/projects" 
//           className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[706.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[127px] ${pathname === '/projects' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
//         >
//           PROJECTS
//         </Link>

//         {/* PROJECTS Active Indicator */}
//         {pathname === '/projects' && (
//           <div className="absolute bg-[#004a9a] h-[30px] left-[636px] rounded-[5px] top-[58px] w-[142px]" />
//         )}

//         {/* SPONSORS */}
//         <Link 
//           href="/sponsors" 
//           className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[864.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[135px] ${pathname === '/sponsors' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
//         >
//           SPONSORS
//         </Link>

//         {/* SPONSORS Active Indicator */}
//         {pathname === '/sponsors' && (
//           <div className="absolute bg-[#004a9a] h-[30px] left-[790px] rounded-[5px] top-[58px] w-[150px]" />
//         )}

//         {/* EVENTS */}
//         <Link 
//           href="/events" 
//           className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[1009.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[99px] ${pathname === '/events' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
//         >
//           EVENTS
//         </Link>

//         {/* EVENTS Active Indicator */}
//         {pathname === '/events' && (
//           <div className="absolute bg-[#004a9a] h-[30px] left-[954px] rounded-[5px] top-[58px] w-[112px]" />
//         )}

//         {/* CONTACT */}
//         <Link 
//           href="/contact" 
//           className={`absolute css-4hzbpn font-['Inter:Bold',sans-serif] font-bold h-[31px] leading-[normal] left-[1149.5px] not-italic text-[20px] text-center text-white top-[61px] translate-x-[-50%] w-[119px] ${pathname === '/contact' ? 'opacity-100' : 'opacity-100 hover:opacity-70'}`}
//         >
//           CONTACT
//         </Link>

//         {/* CONTACT Active Indicator */}
//         {pathname === '/contact' && (
//           <div className="absolute bg-[#004a9a] h-[30px] left-[1084px] rounded-[5px] top-[58px] w-[132px]" />
//         )}
//       </div>
//     </header>
//   );
// }


// 'use client';

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { useState } from 'react';
// import Image from 'next/image';
// import { Menu, X } from 'lucide-react';

// export function Header() {
//   const [show_about_dropdown, set_show_about_dropdown] = useState(false);
//   const [mobile_menu_open, set_mobile_menu_open] = useState(false);
//   const pathname = usePathname();

//   // Navigation items configuration
//   const nav_items = [
//     { label: 'HOME', href: '/', width: 79 },
//     { label: 'PROJECTS', href: '/projects', width: 127 },
//     { label: 'SPONSORS', href: '/sponsors', width: 135 },
//     { label: 'EVENTS', href: '/events', width: 99 },
//     { label: 'CONTACT', href: '/contact', width: 119 },
//   ];

//   const about_dropdown_items = [
//     { label: 'About Us', href: '/about' },
//     { label: 'Our Team', href: '/team' },
//     { label: 'Achievements', href: '/achievements' },
//   ];

//   const is_about_active = ['/about', '/team', '/achievements'].includes(pathname);

//   return (
//     <header className="bg-[#0c0c0e] border-b border-white sticky top-0 z-50">
//       <div className="max-w-[1252px] mx-auto px-4 md:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-[80px] lg:h-[101px]">
//           {/* Logo */}
//           <Link 
//             href="/" 
//             className="relative h-[50px] w-[200px] md:h-[60px] md:w-[240px] lg:h-[70px] lg:w-[286px] flex-shrink-0 transition-transform hover:scale-105 duration-300"
//           >
//             <Image 
//               src="/assets/images/logo.png" 
//               alt="Team Challengers" 
//               fill
//               className="object-contain"
//               priority
//             />
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
//             {/* HOME Link */}
//             <Link 
//               href="/" 
//               className="relative group"
//             >
//               <span className={`font-['Inter',sans-serif] font-bold text-[18px] xl:text-[20px] text-white transition-all duration-300 ${
//                 pathname === '/' ? 'text-white' : 'text-white/90 group-hover:text-white'
//               }`}>
//                 HOME
//               </span>
//               {/* Animated underline */}
//               <span className={`absolute bottom-[-8px] left-0 h-[3px] bg-[#004a9a] transition-all duration-300 ${
//                 pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
//               }`} />
//               {/* Active background */}
//               {pathname === '/' && (
//                 <span className="absolute inset-0 -mx-3 -my-2 bg-[#004a9a] rounded-[5px] -z-10 animate-fadeIn" />
//               )}
//             </Link>

//             {/* ABOUT US Dropdown */}
//             <div 
//               className="relative group"
//               onMouseEnter={() => set_show_about_dropdown(true)}
//               onMouseLeave={() => set_show_about_dropdown(false)}
//             >
//               <button 
//                 className={`flex items-center gap-2 font-['Inter',sans-serif] font-bold text-[18px] xl:text-[20px] transition-all duration-300 ${
//                   is_about_active ? 'text-white' : 'text-white/90 group-hover:text-white'
//                 }`}
//               >
//                 ABOUT US
//                 <Image 
//                   src="/assets/images/dropdown-arrow.png" 
//                   alt="" 
//                   width={14}
//                   height={14}
//                   className={`object-contain transition-transform duration-300 ${
//                     show_about_dropdown ? 'rotate-180' : ''
//                   }`}
//                 />
//               </button>

//               {/* Animated underline */}
//               <span className={`absolute bottom-[-8px] left-0 h-[3px] bg-[#004a9a] transition-all duration-300 ${
//                 is_about_active ? 'w-full' : 'w-0 group-hover:w-full'
//               }`} />

//               {/* Active background */}
//               {is_about_active && (
//                 <span className="absolute inset-0 -mx-3 -my-2 bg-[#004a9a] rounded-[5px] -z-10 animate-fadeIn" />
//               )}

//               {/* Dropdown Menu */}
//               <div className={`absolute top-[calc(100%+12px)] left-0 bg-[#0c0c0e] border border-white/30 rounded-[10px] py-2 w-[200px] shadow-2xl transition-all duration-300 origin-top ${
//                 show_about_dropdown 
//                   ? 'opacity-100 scale-100 translate-y-0' 
//                   : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
//               }`}>
//                 {about_dropdown_items.map((item) => (
//                   <Link 
//                     key={item.href}
//                     href={item.href} 
//                     className={`block px-4 py-3 text-[16px] transition-all duration-200 relative overflow-hidden group/item ${
//                       pathname === item.href 
//                         ? 'text-white bg-[#004a9a]' 
//                         : 'text-white/80 hover:text-white'
//                     }`}
//                   >
//                     <span className="relative z-10">{item.label}</span>
//                     {pathname !== item.href && (
//                       <span className="absolute inset-0 bg-[#004a9a] transform -translate-x-full group-hover/item:translate-x-0 transition-transform duration-300" />
//                     )}
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             {/* Other Navigation Items */}
//             {nav_items.slice(1).map((item) => (
//               <Link 
//                 key={item.href}
//                 href={item.href} 
//                 className="relative group"
//               >
//                 <span className={`font-['Inter',sans-serif] font-bold text-[18px] xl:text-[20px] transition-all duration-300 ${
//                   pathname === item.href ? 'text-white' : 'text-white/90 group-hover:text-white'
//                 }`}>
//                   {item.label}
//                 </span>
//                 {/* Animated underline */}
//                 <span className={`absolute bottom-[-8px] left-0 h-[3px] bg-[#004a9a] transition-all duration-300 ${
//                   pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
//                 }`} />
//                 {/* Active background */}
//                 {pathname === item.href && (
//                   <span className="absolute inset-0 -mx-3 -my-2 bg-[#004a9a] rounded-[5px] -z-10 animate-fadeIn" />
//                 )}
//               </Link>
//             ))}
//           </nav>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => set_mobile_menu_open(!mobile_menu_open)}
//             className="lg:hidden text-white p-2 hover:bg-white/10 rounded-md transition-colors duration-200"
//             aria-label="Toggle menu"
//           >
//             {mobile_menu_open ? (
//               <X className="w-6 h-6" />
//             ) : (
//               <Menu className="w-6 h-6" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
//           mobile_menu_open ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
//         }`}>
//           <nav className="py-4 space-y-1 border-t border-white/20">
//             {/* HOME Link */}
//             <Link 
//               href="/" 
//               onClick={() => set_mobile_menu_open(false)}
//               className={`block px-4 py-3 text-[16px] font-bold transition-all duration-200 rounded-md ${
//                 pathname === '/' 
//                   ? 'text-white bg-[#004a9a]' 
//                   : 'text-white/80 hover:text-white hover:bg-white/5'
//               }`}
//             >
//               HOME
//             </Link>

//             {/* ABOUT US Section */}
//             <div>
//               <button
//                 onClick={() => set_show_about_dropdown(!show_about_dropdown)}
//                 className={`w-full flex items-center justify-between px-4 py-3 text-[16px] font-bold transition-all duration-200 rounded-md ${
//                   is_about_active 
//                     ? 'text-white bg-[#004a9a]' 
//                     : 'text-white/80 hover:text-white hover:bg-white/5'
//                 }`}
//               >
//                 ABOUT US
//                 <Image 
//                   src="/assets/images/dropdown-arrow.png" 
//                   alt="" 
//                   width={14}
//                   height={14}
//                   className={`object-contain transition-transform duration-300 ${
//                     show_about_dropdown ? 'rotate-180' : ''
//                   }`}
//                 />
//               </button>
              
//               {/* Mobile Dropdown */}
//               <div className={`overflow-hidden transition-all duration-300 ${
//                 show_about_dropdown ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
//               }`}>
//                 {about_dropdown_items.map((item) => (
//                   <Link 
//                     key={item.href}
//                     href={item.href}
//                     onClick={() => {
//                       set_mobile_menu_open(false);
//                       set_show_about_dropdown(false);
//                     }}
//                     className={`block pl-8 pr-4 py-3 text-[15px] transition-all duration-200 ${
//                       pathname === item.href 
//                         ? 'text-white bg-[#004a9a]/70' 
//                         : 'text-white/70 hover:text-white hover:bg-white/5'
//                     }`}
//                   >
//                     {item.label}
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             {/* Other Navigation Items */}
//             {nav_items.slice(1).map((item) => (
//               <Link 
//                 key={item.href}
//                 href={item.href}
//                 onClick={() => set_mobile_menu_open(false)}
//                 className={`block px-4 py-3 text-[16px] font-bold transition-all duration-200 rounded-md ${
//                   pathname === item.href 
//                     ? 'text-white bg-[#004a9a]' 
//                     : 'text-white/80 hover:text-white hover:bg-white/5'
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </nav>
//         </div>
//       </div>

//       {/* Bottom border line - desktop only */}
//       <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-[2px] bg-white" />
//     </header>
//   );
// }




'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [show_about_dropdown, set_show_about_dropdown] = useState(false);
  const [mobile_menu_open, set_mobile_menu_open] = useState(false);
  const pathname = usePathname();

  // Navigation items configuration
  const nav_items = [
    { label: 'HOME', href: '/', width: 79 },
    { label: 'PROJECTS', href: '/projects', width: 127 },
    { label: 'SPONSORS', href: '/sponsors', width: 135 },
    { label: 'EVENTS', href: '/events', width: 99 },
    { label: 'CONTACT', href: '/contact', width: 119 },
  ];

  const about_dropdown_items = [
    { label: 'About Us', href: '/about' },
    { label: 'Our Team', href: '/team' },
    { label: 'Achievements', href: '/achievements' },
  ];

  const is_about_active = ['/about', '/team', '/achievements'].includes(pathname);

  return (
    <header className="bg-[#0c0c0e] border-b border-white sticky top-0 z-50">
      <div className="max-w-[1252px] mx-auto px-4 md:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-[80px] lg:h-[101px]">
          {/* Logo */}
          <Link 
            href="/" 
            className="relative h-[50px] w-[200px] md:h-[60px] md:w-[240px] lg:h-[70px] lg:w-[286px] flex-shrink-0 transition-transform hover:scale-105 duration-300"
          >
            <Image 
              src="/assets/images/logo.png" 
              alt="Team Challengers" 
              fill
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {/* HOME Link */}
            <Link 
              href="/" 
              className="relative group"
            >
              <span className={`font-['Inter',sans-serif] font-bold text-[18px] xl:text-[20px] text-white transition-all duration-300 ${
                pathname === '/' ? 'text-white' : 'text-white/90 group-hover:text-white'
              }`}>
                HOME
              </span>
              {/* Animated underline */}
              <span className={`absolute bottom-[-8px] left-0 h-[3px] bg-[#004a9a] transition-all duration-300 ${
                pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
              {/* Active background */}
              {pathname === '/' && (
                <span className="absolute inset-0 -mx-3 -my-2 bg-[#004a9a] rounded-[5px] -z-10 animate-fadeIn" />
              )}
            </Link>

            {/* ABOUT US Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => set_show_about_dropdown(true)}
              onMouseLeave={() => set_show_about_dropdown(false)}
            >
              <button 
                className={`flex items-center gap-2 font-['Inter',sans-serif] font-bold text-[18px] xl:text-[20px] transition-all duration-300 ${
                  is_about_active ? 'text-white' : 'text-white/90 group-hover:text-white'
                }`}
              >
                ABOUT US
                <Image 
                  src="/assets/images/dropdown-arrow.png" 
                  alt="" 
                  width={14}
                  height={14}
                  className={`object-contain transition-transform duration-300 ${
                    show_about_dropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Animated underline */}
              <span className={`absolute bottom-[-8px] left-0 h-[3px] bg-[#004a9a] transition-all duration-300 ${
                is_about_active ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />

              {/* Active background */}
              {is_about_active && (
                <span className="absolute inset-0 -mx-3 -my-2 bg-[#004a9a] rounded-[5px] -z-10 animate-fadeIn" />
              )}

              {/* Dropdown Menu - Fixed version with better spacing and opacity */}
              <div className={`absolute top-[calc(100%+20px)] left-0 bg-[#0c0c0e] border border-white/50 rounded-[10px] py-2 w-[200px] shadow-2xl transition-all duration-300 origin-top z-[100] ${
                show_about_dropdown 
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
                  : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
              }`}>
                {/* Gap filler to prevent dropdown from closing when moving mouse */}
                <div className="absolute bottom-full left-0 right-0 h-[20px]" />
                
                {about_dropdown_items.map((item) => (
                  <Link 
                    key={item.href}
                    href={item.href} 
                    className={`block px-4 py-3 text-[16px] transition-all duration-200 relative overflow-hidden group/item ${
                      pathname === item.href 
                        ? 'text-white bg-[#004a9a]' 
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {pathname !== item.href && (
                      <span className="absolute inset-0 bg-[#004a9a] transform -translate-x-full group-hover/item:translate-x-0 transition-transform duration-300" />
                    )}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other Navigation Items */}
            {nav_items.slice(1).map((item) => (
              <Link 
                key={item.href}
                href={item.href} 
                className="relative group"
              >
                <span className={`font-['Inter',sans-serif] font-bold text-[18px] xl:text-[20px] transition-all duration-300 ${
                  pathname === item.href ? 'text-white' : 'text-white/90 group-hover:text-white'
                }`}>
                  {item.label}
                </span>
                {/* Animated underline */}
                <span className={`absolute bottom-[-8px] left-0 h-[3px] bg-[#004a9a] transition-all duration-300 ${
                  pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
                {/* Active background */}
                {pathname === item.href && (
                  <span className="absolute inset-0 -mx-3 -my-2 bg-[#004a9a] rounded-[5px] -z-10 animate-fadeIn" />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => set_mobile_menu_open(!mobile_menu_open)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-md transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {mobile_menu_open ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobile_menu_open ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="py-4 space-y-1 border-t border-white/20">
            {/* HOME Link */}
            <Link 
              href="/" 
              onClick={() => set_mobile_menu_open(false)}
              className={`block px-4 py-3 text-[16px] font-bold transition-all duration-200 rounded-md ${
                pathname === '/' 
                  ? 'text-white bg-[#004a9a]' 
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              HOME
            </Link>

            {/* ABOUT US Section */}
            <div>
              <button
                onClick={() => set_show_about_dropdown(!show_about_dropdown)}
                className={`w-full flex items-center justify-between px-4 py-3 text-[16px] font-bold transition-all duration-200 rounded-md ${
                  is_about_active 
                    ? 'text-white bg-[#004a9a]' 
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                ABOUT US
                <Image 
                  src="/assets/images/dropdown-arrow.png" 
                  alt="" 
                  width={14}
                  height={14}
                  className={`object-contain transition-transform duration-300 ${
                    show_about_dropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {/* Mobile Dropdown */}
              <div className={`overflow-hidden transition-all duration-300 ${
                show_about_dropdown ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {about_dropdown_items.map((item) => (
                  <Link 
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      set_mobile_menu_open(false);
                      set_show_about_dropdown(false);
                    }}
                    className={`block pl-8 pr-4 py-3 text-[15px] transition-all duration-200 ${
                      pathname === item.href 
                        ? 'text-white bg-[#004a9a]/70' 
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other Navigation Items */}
            {nav_items.slice(1).map((item) => (
              <Link 
                key={item.href}
                href={item.href}
                onClick={() => set_mobile_menu_open(false)}
                className={`block px-4 py-3 text-[16px] font-bold transition-all duration-200 rounded-md ${
                  pathname === item.href 
                    ? 'text-white bg-[#004a9a]' 
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom border line - desktop only */}
      <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-[2px] bg-white" />
    </header>
  );
}