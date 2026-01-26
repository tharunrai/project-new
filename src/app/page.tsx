import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-black text-white min-h-[738px] overflow-hidden">
        {/* Background Image - Rotated */}
        <div className="absolute flex h-[1074px] items-center justify-center left-[-118px] mix-blend-hard-light top-[-161px] w-[1432px]">
          <div className="flex-none rotate-[90deg]">
            <div className="h-[1432px] opacity-70 relative w-[1074px]">
              <Image 
                src="/assets/images/hero-background.png" 
                alt="" 
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Intersect Image */}
        <div className="absolute h-[628px] left-0 mix-blend-hard-light right-[10.83%] top-[100px]">
          <Image 
            src="/assets/images/intersect.png" 
            alt="" 
            fill
            className="object-cover"
          />
        </div>

        {/* Bot Arm Images */}
        <div className="absolute aspect-[525/562] left-[58.71%] right-[5.51%] top-[248px]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image 
              src="/assets/images/bot-arm.png" 
              alt="" 
              fill
              className="object-cover"
              style={{ height: '124.56%' }}
            />
          </div>
        </div>
        <div className="absolute aspect-[525/562] left-[58.71%] mix-blend-multiply right-[5.51%] top-[248px]">
          <div className="absolute inset-0 opacity-50 overflow-hidden pointer-events-none">
            <Image 
              src="/assets/images/bot-arm.png" 
              alt="" 
              fill
              className="object-cover"
              style={{ height: '124.56%' }}
            />
          </div>
        </div>

        <div className="relative z-10 max-w-[1252px] mx-auto px-8 py-32">
          <h1 className="text-[80px] font-['Outfit'] font-bold leading-[90px] mb-8 uppercase">
            TEAM
            <br />
            CHALLENGERS
          </h1>
          
          <div className="flex items-center gap-8 mb-12">
            <p className="text-[27px] font-['Outfit'] font-medium">INVENT</p>
            <span className="w-2 h-2 bg-white rounded-full"></span>
            <p className="text-[27px] font-['Outfit'] font-medium">INNOVATE</p>
            <span className="w-2 h-2 bg-white rounded-full"></span>
            <p className="text-[27px] font-['Outfit'] font-medium">IMPROVISE</p>
          </div>

          <div className="flex gap-4">
            <Link 
              href="/achievements"
              className="bg-black border-[1.5px] border-white rounded-[25px] px-8 py-3 text-[17px] font-['Outfit'] font-bold hover:bg-white hover:text-black transition-colors"
            >
              ACHIEVEMENTS
            </Link>
            <Link 
              href="/gallery"
              className="bg-black border-[1.5px] border-white rounded-[25px] px-8 py-3 text-[17px] font-['Outfit'] font-bold hover:bg-white hover:text-black transition-colors"
            >
              GALLERY
            </Link>
            <a 
              href="https://www.youtube.com/watch?v=JIrprb3KgBA"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black border-[1.5px] border-white rounded-[25px] px-8 py-3 text-[17px] font-['Outfit'] font-bold hover:bg-white hover:text-black transition-colors"
            >
              TRAILER
            </a>
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1252px] mx-auto px-8">
          <h2 className="text-[70px] font-['Outfit'] font-bold text-[#004a9a] mb-16 uppercase">BRANCHES</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Aeromodelling */}
            <div className="bg-white border-3 border-black rounded-[20px] p-8 text-center">
              <div className="w-[120px] h-[120px] border-2 border-black rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="relative w-[80px] h-[80px]">
                  <Image 
                    src="/assets/images/rocket-icon.png" 
                    alt="Aeromodelling" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.6)] mb-6">
                We work on several types of Planes and Nano Satellites.
              </p>
              <div className="bg-[#0a54a5] border-[1.5px] border-[#000035] rounded-[20px] px-6 py-3">
                <p className="text-white font-['Outfit'] font-semibold text-[17px]">
                  AEROMODELLING
                  <br />
                  AND SPACE
                </p>
              </div>
            </div>

            {/* Robotics */}
            <div className="bg-white border-3 border-black rounded-[20px] p-8 text-center">
              <div className="w-[120px] h-[120px] border-2 border-black rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="relative w-[80px] h-[80px]">
                  <Image 
                    src="/assets/images/robot-arm-icon.png" 
                    alt="Robotics" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)] mb-6">
                We work on several Robotics and Aerial Robotics Projects
              </p>
              <div className="bg-[#0a54a5] border-[1.5px] border-[#000035] rounded-[20px] px-6 py-3">
                <p className="text-white font-['Outfit'] font-semibold text-[17px]">
                  ROBOTICS AND
                  <br />
                  AERIAL ROBOTICS
                </p>
              </div>
            </div>

            {/* Programming */}
            <div className="bg-white border-3 border-black rounded-[20px] p-8 text-center">
              <div className="w-[120px] h-[120px] border-2 border-black rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="relative w-[80px] h-[80px]">
                  <Image 
                    src="/assets/images/computer-icon.png" 
                    alt="Programming" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)] mb-6">
                We apply programming on drones, and work on Web dev And app dev as well
              </p>
              <div className="bg-[#0a54a5] border-[1.5px] border-[#000035] rounded-[20px] px-6 py-3">
                <p className="text-white font-['Outfit'] font-semibold text-[20px]">
                  PROGRAMMING
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-24" style={{background: 'linear-gradient(116.197deg, rgb(0, 25, 52) 0%, rgb(0, 123, 255) 100%)'}}>
        <div className="max-w-[1252px] mx-auto px-8">
          <h2 className="text-[50px] font-['Outfit'] font-semibold text-white text-center mb-16 uppercase">
            YOUR JOURNEY BEGINS HERE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Contact Us */}
            <div className="bg-white border-2 border-black rounded-[20px] p-6 text-center">
              <div className="w-[100px] h-[100px] bg-[#161616] border-3 border-white rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="relative w-[50px] h-[50px]">
                  <Image 
                    src="/assets/images/contact-icon.png" 
                    alt="Contact Us" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <h3 className="text-[20px] font-['Outfit'] font-semibold text-[#0a54a5] mb-2 uppercase">
                Contact Us
              </h3>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)]">
                Contact us through our social media handles and Email
              </p>
            </div>

            {/* Consult Us */}
            <div className="bg-white border-2 border-black rounded-[20px] p-6 text-center">
              <div className="w-[100px] h-[100px] bg-[#161616] border-3 border-white rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="relative w-[50px] h-[50px]">
                  <Image 
                    src="/assets/images/communication-icon.png" 
                    alt="Consult Us" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <h3 className="text-[20px] font-['Outfit'] font-semibold text-[#0a54a5] mb-2 uppercase">
                Consult Us
              </h3>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)]">
                Connect with us to start your journey
              </p>
            </div>

            {/* Aim With Us */}
            <div className="bg-white border-2 border-black rounded-[20px] p-6 text-center">
              <div className="w-[100px] h-[100px] bg-[#161616] border-3 border-white rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="relative w-[50px] h-[50px]">
                  <Image 
                    src="/assets/images/target-icon.png" 
                    alt="Aim With Us" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <h3 className="text-[20px] font-['Outfit'] font-semibold text-[#0a54a5] mb-2 uppercase">
                Aim With Us
              </h3>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)]">
                Aim with us to start your journey in Tech
              </p>
            </div>

            {/* Achieve With Us */}
            <div className="bg-white border-2 border-black rounded-[20px] p-6 text-center">
              <div className="w-[100px] h-[100px] bg-[#161616] border-3 border-white rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="relative w-[50px] h-[50px]">
                  <Image 
                    src="/assets/images/award-icon.png" 
                    alt="Achieve With Us" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <h3 className="text-[20px] font-['Outfit'] font-semibold text-[#0a54a5] mb-2 uppercase">
                Achieve With Us
              </h3>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)]">
                Achieve your goal with us all time
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
