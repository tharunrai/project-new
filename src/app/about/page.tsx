import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-[1252px] mx-auto px-8">
          <h1 className="text-center text-[#0a54a5] text-[60px] font-['Outfit'] font-bold mb-16 uppercase">
            ABOUT US
          </h1>

          {/* Three Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {/* Challengers Card */}
            <div className="bg-white border-2 border-black rounded-[20px] p-8 text-center">
              <div className="w-[80px] h-[80px] bg-[#0a54a5] rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="relative w-12 h-12">
                  <Image src="/assets/images/mortarboard-icon.png" alt="" fill className="object-contain" />
                </div>
              </div>
              <h3 className="text-[25px] font-['Outfit'] font-semibold text-black mb-4 uppercase">
                CHALLENGERS
              </h3>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)] leading-relaxed">
                Inspired by The Icarus Paradox, the team name was decided. Aiming to go beyond what is possible, our motto is &quot;Perfection Lies with the Perfect Team&quot;.
              </p>
            </div>

            {/* Our Vision Card */}
            <div className="bg-white border-2 border-black rounded-[20px] p-8 text-center">
              <div className="w-[80px] h-[80px] bg-[#0a54a5] rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="relative w-12 h-12">
                  <Image src="/assets/images/vision-icon.png" alt="" fill className="object-contain" />
                </div>
              </div>
              <h3 className="text-[25px] font-['Outfit'] font-semibold text-black mb-4 uppercase">
                OUR VISION
              </h3>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)] leading-relaxed">
                Inspired by The Icarus Paradox, the team name was decided. Aiming to go beyond what is possible, &quot;Break the Limit, Have no Boundery&quot;
              </p>
            </div>

            {/* Our Mission Card */}
            <div className="bg-white border-2 border-black rounded-[20px] p-8 text-center">
              <div className="w-[80px] h-[80px] bg-[#0a54a5] rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="relative w-12 h-12">
                  <Image src="/assets/images/mission-icon.png" alt="" fill className="object-contain" />
                </div>
              </div>
              <h3 className="text-[25px] font-['Outfit'] font-semibold text-black mb-4 uppercase">
                OUR MISSION
              </h3>
              <p className="text-[15px] font-['Outfit'] text-[rgba(0,0,0,0.7)] leading-relaxed">
                To provide a platform to students teams. To impart greater learning experiences to students. To participate in various challenges
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Excellence Section */}
      <section className="bg-white py-24">
        <div className="max-w-[1252px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Left Side - Images */}
            <div className="flex flex-col items-center gap-8">
              <div className="relative w-full max-w-[400px] h-[300px]">
                <Image src="/assets/images/rc-plane.png" alt="RC Plane" fill className="object-cover rounded-lg" />
              </div>
              <div className="relative w-full max-w-[400px] h-[300px]">
                <Image src="/assets/images/drone.png" alt="Drone" fill className="object-cover rounded-lg" />
              </div>
              <div className="relative w-full max-w-[400px] h-[300px]">
                <Image src="/assets/images/satellite.png" alt="Satellite" fill className="object-cover rounded-lg" />
              </div>
            </div>

            {/* Right Side - Content */}
            <div>
              <p className="text-[#004a9a] text-[25px] font-['Outfit'] font-semibold mb-4 uppercase">
                WE ARE CHALLENGERS
              </p>
              <h2 className="text-[55px] font-['Outfit'] font-semibold leading-tight mb-8 uppercase">
                WE ARE ALWAYS HAPPY<br />
                TO <span className="text-[#004a9a] font-bold">ASSIST YOU</span>
              </h2>

              <p className="text-[25px] font-['Outfit'] text-black mb-8">
                Level of Excellence
              </p>

              {/* Progress Bars */}
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-[25px] font-['Outfit'] font-light uppercase">AERONAUTICS</p>
                    <p className="text-[25px] font-['Outfit'] font-light">90%</p>
                  </div>
                  <div className="h-[5px] bg-[#9DBBDB] rounded-full">
                    <div className="h-full w-[90%] rounded-full" style={{background: 'linear-gradient(90deg, #007BFF 0%, #04203F 100%)'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-[25px] font-['Outfit'] font-light uppercase">ROBOTICS</p>
                    <p className="text-[25px] font-['Outfit'] font-light">85%</p>
                  </div>
                  <div className="h-[5px] bg-[#9DBBDB] rounded-full">
                    <div className="h-full w-[85%] rounded-full" style={{background: 'linear-gradient(90deg, #007BFF 0%, #04203F 100%)'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <p className="text-[25px] font-['Outfit'] font-light uppercase">PROGRAMMING</p>
                    <p className="text-[25px] font-['Outfit'] font-light">95%</p>
                  </div>
                  <div className="h-[5px] bg-[#9DBBDB] rounded-full">
                    <div className="h-full w-[95%] rounded-full" style={{background: 'linear-gradient(90deg, #007BFF 0%, #04203F 100%)'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
