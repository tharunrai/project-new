// "use client";

// import { motion } from "framer-motion";
// import Image from "next/image";
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";

// interface Props {
//   name: string;
//   role: string;
//   image: string;
//   linkedin?: string;
//   instagram?: string;
//   github?: string;
// }

// export default function FlipTeamCard({
//   name,
//   role,
//   image,
//   linkedin,
//   instagram,
//   github,
// }: Props) {

//   return (
//     <div className="perspective w-[240px] h-[320px]">
//       <motion.div
//         className="relative w-full h-full"
//         whileHover={{ rotateY: 180 }}
//         transition={{ duration: 0.6 }}
//         style={{ transformStyle: "preserve-3d" }}
//       >

//         {/* FRONT SIDE */}
//         <Card className="
//           absolute w-full h-full
//           backface-hidden
//           border border-[#0a54a5]
//           overflow-hidden
//         ">
//           <div className="h-[200px] w-full relative">
//             <Image
//               src={image}
//               alt={name}
//               fill
//               className="object-cover"
//             />
//           </div>

//           <div className="p-4 text-center">
//             <h3 className="text-lg font-bold text-[#0a54a5]">
//               {name}
//             </h3>

//             <p className="text-gray-500 text-sm">
//               {role}
//             </p>
//           </div>
//         </Card>

//         {/* BACK SIDE */}
//         <Card className="
//           absolute w-full h-full
//           backface-hidden rotate-y-180
//           flex flex-col items-center justify-center
//           bg-[#0a54a5] text-white
//           p-4
//         ">

//           <h3 className="text-xl font-bold mb-1">
//             {name}
//           </h3>

//           <p className="mb-6 text-sm opacity-80">
//             {role}
//           </p>

//           <div className="flex gap-3">
//             {linkedin && (
//               <Button variant="secondary" size="sm">
//                 LinkedIn
//               </Button>
//             )}

//             {github && (
//               <Button variant="secondary" size="sm">
//                 GitHub
//               </Button>
//             )}

//             {instagram && (
//               <Button variant="secondary" size="sm">
//                 Instagram
//               </Button>
//             )}
//           </div>

//         </Card>

//       </motion.div>
//     </div>
//   );
// }
import Image from "next/image";
import { Linkedin, Instagram, Github } from "lucide-react";

interface FlipTeamCardProps {
  name: string;
  role: string;
  image: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  githubUrl?: string;
}

export function FlipTeamCard({
  name,
  role,
  image,
  linkedinUrl = "#",
  instagramUrl = "#",
  githubUrl = "#",
}: FlipTeamCardProps) {
  return (
    <div className="w-[260px] h-[380px]">

      {/* White Card Container */}
      <div className="w-full h-full bg-white border border-blue-600 rounded-xl shadow-lg flex flex-col items-center p-5">

        {/* IMAGE FLIP AREA */}
        <div className="w-[220px] h-[240px] mb-4">

          {/* hover trigger stays here */}
          <div className="perspective-1000 w-full h-full group">

            {/* rotating element */}
            <div className="relative w-full h-full transition-transform duration-500 transform-style-3d group-hover:rotate-y-180">

              {/* FRONT SIDE */}
              <div className="absolute w-full h-full backface-hidden">
                <div className="w-full h-full bg-white rounded-lg flex items-center justify-center shadow-md">
                  <div className="relative w-[200px] h-[220px] overflow-hidden rounded-md border">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* BACK SIDE */}
              <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-blue-700 text-white rounded-lg flex flex-col items-center justify-center">

                <h3 className="text-lg font-semibold mb-4">
                  Connect with {name}
                </h3>

                <div className="flex gap-6">
                  <a href={linkedinUrl} target="_blank" className="hover:scale-110 transition">
                    <Linkedin size={30} className="text-white" />
                  </a>
                  <a href={instagramUrl} target="_blank" className="hover:scale-110 transition">
                    <Instagram size={30} className="text-white" />
                  </a>
                  <a href={githubUrl} target="_blank" className="hover:scale-110 transition">
                    <Github size={30} className="text-white" />
                  </a>
                </div>

              </div>

            </div>
          </div>
        </div>

        {/* NAME & ROLE (always visible) */}
        <h2 className="text-xl font-bold text-blue-700 text-center">
          {name}
        </h2>

        <p className="text-gray-500 text-sm text-center">
          {role}
        </p>

      </div>
    </div>
  );
}
