import Image from 'next/image';
import Link from 'next/link';

const projects = [
  "RC and Auto Planes",
  "Aerial Robotics",
  "Nano Satellite",
  "Autonomous Bot",
  "Mars Rover",
  "Rocket Science",
  "Web designing",
  "App development",
  "Space Balloon"
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-[1252px] mx-auto px-8">
        <h1 className="text-center text-[60px] font-['Outfit'] font-semibold mb-16">
          WE ARE PLEASED TO PUT
          <br />
          FORWARD OUR <span className="font-bold text-[#0a54a5]">PROJECTS</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-24">
          {projects.map((project, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image src="/assets/images/check-icon.png" alt="" fill className="object-contain" />
              </div>
              <p className="text-[30px] font-['Outfit'] text-black">{project}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-[35px] font-['Outfit'] font-medium text-[#0a54a5] mb-2">
            Ideas?
          </p>
          <h2 className="text-[50px] font-['Outfit'] font-semibold text-black mb-8">
            SHARE YOUR DETAILS
          </h2>
          <Link 
            href="/contact"
            className="inline-block bg-[#0a54a5] border-3 border-[#000035] text-white rounded-full px-12 py-4 text-[23px] font-['Outfit'] font-medium hover:bg-[#014a99] transition-colors"
          >
            PROCEED TO FORM
          </Link>
        </div>
      </div>
    </div>
  );
}
