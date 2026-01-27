'use client';

import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-[#0c0c0e] text-white py-20">
      <div className="max-w-[1252px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Section */}
          <div>
            <div className="relative h-[58px] w-[200px] mb-6">
              <Image 
                src="/assets/images/logo-footer.png" 
                alt="Team Challengers" 
                fill
                className="object-contain"
              />
            </div>
            <p className="text-[17px] text-white mb-4 max-w-md">
              We are ready to assist you all the time.
              <br />
              We are glad to let you know about us.
            </p>
            
            <div className="space-y-3 mt-8">
              <div className="flex items-center gap-3 text-[rgba(255,255,255,0.7)]">
                <div className="relative w-5 h-5 opacity-70">
                  <Image 
                    src="/assets/images/email-icon.png" 
                    alt="" 
                    fill
                    className="object-contain"
                  />
                </div>
                <a href="mailto:challengers@sahyadri.edu.in" className="text-[15px] hover:text-white transition-colors">
                  challengers@sahyadri.edu.in
                </a>
              </div>
              
              <div className="flex items-center gap-3 text-[rgba(255,255,255,0.7)]">
                <div className="relative w-5 h-5 opacity-70">
                  <Image 
                    src="/assets/images/location-icon.png" 
                    alt="" 
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-[15px]">
                  <p className="m-0">Sahyadri Campus,</p>
                  <p className="m-0">Adyar - 575007,</p>
                  <p className="m-0">Karnataka</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex justify-between gap-12">
            {/* Links */}
            <div className="bg-[#0c0c0e] border-2 border-[rgba(255,255,255,0.5)] rounded-[20px] px-8 py-6 flex-1">
              <h3 className="text-[35px] font-['Outfit'] font-semibold mb-6">LINKS</h3>
              <nav className="space-y-4">
                <Link href="/" className="flex items-center gap-2 text-[20px] hover:text-[#0a54a5] transition-colors">
                  <div className="flex items-center justify-center">
                    <div className="relative w-3 h-3">
                      <Image 
                        src="/assets/images/arrow-right.png" 
                        alt="" 
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>Home</span>
                </Link>
                <Link href="/about" className="flex items-center gap-2 text-[20px] hover:text-[#0a54a5] transition-colors">
                  <div className="flex items-center justify-center">
                    <div className="relative w-3 h-3">
                      <Image 
                        src="/assets/images/arrow-right.png" 
                        alt="" 
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>About</span>
                </Link>
                <Link href="/team" className="flex items-center gap-2 text-[20px] hover:text-[#0a54a5] transition-colors">
                  <div className="flex items-center justify-center">
                    <div className="relative w-3 h-3">
                      <Image 
                        src="/assets/images/arrow-right.png" 
                        alt="" 
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>Team</span>
                </Link>
                <Link href="/projects" className="flex items-center gap-2 text-[20px] hover:text-[#0a54a5] transition-colors">
                  <div className="flex items-center justify-center">
                    <div className="relative w-3 h-3">
                      <Image 
                        src="/assets/images/arrow-right.png" 
                        alt="" 
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>Projects</span>
                </Link>
                <Link href="/sponsors" className="flex items-center gap-2 text-[20px] hover:text-[#0a54a5] transition-colors">
                  <div className="flex items-center justify-center">
                    <div className="relative w-3 h-3">
                      <Image 
                        src="/assets/images/arrow-right.png" 
                        alt="" 
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>Sponsors</span>
                </Link>
                <Link href="/events" className="flex items-center gap-2 text-[20px] hover:text-[#0a54a5] transition-colors">
                  <div className="flex items-center justify-center">
                    <div className="relative w-3 h-3">
                      <Image 
                        src="/assets/images/arrow-right.png" 
                        alt="" 
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>Events</span>
                </Link>
                <Link href="/contact" className="flex items-center gap-2 text-[20px] hover:text-[#0a54a5] transition-colors">
                  <div className="flex items-center justify-center">
                    <div className="relative w-3 h-3">
                      <Image 
                        src="/assets/images/arrow-right.png" 
                        alt="" 
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>Contact</span>
                </Link>
              </nav>
            </div>

            {/* Socials */}
            <div className="bg-[#0c0c0e] border-2 border-[rgba(255,255,255,0.5)] rounded-[20px] px-8 py-6 flex-1">
              <h3 className="text-[35px] font-['Outfit'] font-semibold mb-6">SOCIALS</h3>
              <div className="space-y-4">
                <a 
                  href="https://instagram.com/challengers_sahyadri" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 hover:text-[#0a54a5] transition-colors"
                >
                  <div className="relative w-6 h-6">
                    <Image 
                      src="/assets/images/instagram-icon.png" 
                      alt="Instagram" 
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[20px]">Instagram</span>
                </a>
                <a 
                  href="https://facebook.com/challengers.sahyadri" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 hover:text-[#0a54a5] transition-colors"
                >
                  <div className="relative w-6 h-6">
                    <Image 
                      src="/assets/images/facebook-icon.png" 
                      alt="Facebook" 
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[20px]">Facebook</span>
                </a>
                <a 
                  href="https://youtube.com/@challengers_sahyadri" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 hover:text-[#0a54a5] transition-colors"
                >
                  <div className="relative w-6 h-6">
                    <Image 
                      src="/assets/images/youtube-icon.png" 
                      alt="YouTube" 
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[20px]">YouTube</span>
                </a>
                <a 
                  href="https://linkedin.com/company/team-challengers" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 hover:text-[#0a54a5] transition-colors"
                >
                  <div className="relative w-6 h-6">
                    <Image 
                      src="/assets/images/linkedin-icon.png" 
                      alt="LinkedIn" 
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[20px]">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.2)] text-center">
          <p className="text-[15px] text-[rgba(255,255,255,0.7)]">
            © {new Date().getFullYear()} Team Challengers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
