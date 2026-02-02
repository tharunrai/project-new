import AchievementCarousel from "@/components/common/achievement-carousel";
import { Permanent_Marker } from "next/font/google";

const marker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
});



export default function Achievements() {
  return (
    <div className="min-h-screen bg-white py-12 px-6">

      <div className="max-w-7xl mx-auto">

        {/*  HERO TEXT  */}
        <div className="text-center mb-12">
         <h1 className="text-5xl md:text-7xl font-bold text-center">
           WE ARE THRILLED TO LET YOU KNOW ABOUT OUR{" "}
          <span className="text-[#0a54a5]">ACHIEVEMENTS</span>
         </h1>

        </div>


        {/* STATS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-12">

          <Stat label="INTERNATIONAL COMPETITIONS" value="8" />
          <Stat label="NATIONAL COMPETITIONS" value="12" />
          <Stat label="PATENTS / PAPERS" value="4" />

        </div>


        {/*  CAROUSEL  */}
        <AchievementCarousel />

      </div>
    </div>
  );
}



function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm uppercase text-gray-600 mb-2">{label}</p>
      <p className="className={`${marker.className} text-7xl text-[#0a54a5] leading-none`}">{value}</p>
    </div>
  );
}
