// import TeamSection from "@/components/common/Team-Section";
import FlipTeamSection from "@/components/common/Flip-Team-Section";

export default function Team() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-313 mx-auto px-8">
        <h1 className="text-center text-[60px] font-['Outfit'] font-bold text-[#0a54a5] mb-16 uppercase">
          OUR TEAM
        </h1>
        <p className="text-center text-[25px] font-['Outfit'] text-gray-600">
          Meet the amazing people behind Team Challengers
        </p>
        {/* <TeamSection /> */}
         <FlipTeamSection />
        {/* Team content will be added here */}
      </div>
    </div>
  );
}
