import { TeamCard } from "@/components/common/Team-Card";
import { positioned_roles, team_members } from "@/lib/Team-Data";

export default function Team() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-blue-50/20 py-24 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        {/* Page Title with gradient animation */}
        <div className="text-center mb-16 animate-fade-in-down">
          <h1 className="text-[60px] md:text-[80px] font-['Outfit'] font-extrabold mb-4 uppercase tracking-tight relative inline-block cursor-default">
            <span className="text-[#0a54a5] hover:text-white transition-colors duration-300 drop-shadow-[0_0_20px_rgba(10,84,165,0.3)] hover:drop-shadow-[0_0_30px_rgba(10,84,165,0.9)]">
              OUR 
            </span>
            <span className="text-white bg-[#0a54a5] px-3 py-1 ml-3 rounded-xl shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 inline-block hover:rotate-2">
              TEAM
            </span>
          </h1>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#0a54a5] via-[#0a54a5] to-[#004a9a] mx-auto mb-6 rounded-full hover:w-40 hover:h-2 transition-all duration-300" />
          <p className="text-[25px] font-['Outfit'] text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Meet the amazing people behind Team Challengers
          </p>
        </div>

        {/* Positioned Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mb-28">
          {positioned_roles.map((member, index) => (
            <div
              key={`positioned-${index}`}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <TeamCard
                name={member.name}
                role={member.role}
                image={member.image}
                linkedinUrl={member.linkedinUrl}
                instagramUrl={member.instagramUrl}
                githubUrl={member.githubUrl}
              />
            </div>
          ))}
        </div>

        {/* Team Members Section */}
        <div className="mt-28 animate-fade-in">
          <div className="text-center mb-12">
            <h2 className="text-[50px] md:text-[60px] font-['Outfit'] font-extrabold mb-4 uppercase tracking-tight relative inline-block cursor-default">
              <span className="text-white bg-gradient-to-r from-[#0a54a5] to-[#004a9a] px-6 py-3 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-block hover:-rotate-1">
                TEAM
              </span>
              <span className="text-[#0a54a5] ml-4 drop-shadow-[0_0_15px_rgba(10,84,165,0.3)] hover:text-white hover:drop-shadow-[0_0_25px_rgba(10,84,165,0.9)] transition-all duration-300">
                MEMBERS
              </span>
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-[#0a54a5] via-[#0a54a5] to-[#004a9a] mx-auto rounded-full hover:w-32 hover:h-2 transition-all duration-300" />
          </div>
          
          {/* Team Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {team_members.map((member, index) => (
              <div
                key={`member-${index}`}
                className="animate-fade-in-up"
                style={{ animationDelay: `${(index + positioned_roles.length) * 100}ms` }}
              >
                <TeamCard
                  name={member.name}
                  role={member.role}
                  image={member.image}
                  linkedinUrl={member.linkedinUrl}
                  instagramUrl={member.instagramUrl}
                  githubUrl={member.githubUrl}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
