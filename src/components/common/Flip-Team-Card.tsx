
// import Image from "next/image";
// import { Linkedin, Instagram, Github } from "lucide-react";

// interface FlipTeamCardProps {
//   name: string;
//   role: string;
//   image: string;
//   linkedinUrl?: string;
//   instagramUrl?: string;
//   githubUrl?: string;
// }

// export function FlipTeamCard({
//   name,
//   role,
//   image,
//   linkedinUrl = "#",
//   instagramUrl = "#",
//   githubUrl = "#",
// }: FlipTeamCardProps) {
//   return (
//     <div className="w-[260px] h-[380px]">

//       {/* White Card Container */}
//       <div className="w-full h-full bg-white border border-blue-600 rounded-xl shadow-lg flex flex-col items-center p-5">

//         {/* IMAGE FLIP AREA */}
//         <div className="w-[220px] h-[240px] mb-4">

//           {/* hover trigger stays here */}
//           <div className="perspective-1000 w-full h-full group">

//             {/* rotating element */}
//             <div className="relative w-full h-full transition-transform duration-500 transform-style-3d group-hover:rotate-y-180">

//               {/* FRONT SIDE */}
//               <div className="absolute w-full h-full backface-hidden">
//                 <div className="w-full h-full bg-white rounded-lg flex items-center justify-center shadow-md">
//                   <div className="relative w-[200px] h-[220px] overflow-hidden rounded-md border">
//                     <Image
//                       src={image}
//                       alt={name}
//                       fill
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* BACK SIDE */}
//               <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-blue-700 text-white rounded-lg flex flex-col items-center justify-center">

//                 <h3 className="text-lg font-semibold mb-4">
//                   Connect with {name}
//                 </h3>

//                 <div className="flex gap-6">
//                   <a href={linkedinUrl} target="_blank" className="hover:scale-110 transition">
//                     <Linkedin size={30} className="text-white" />
//                   </a>
//                   <a href={instagramUrl} target="_blank" className="hover:scale-110 transition">
//                     <Instagram size={30} className="text-white" />
//                   </a>
//                   <a href={githubUrl} target="_blank" className="hover:scale-110 transition">
//                     <Github size={30} className="text-white" />
//                   </a>
//                 </div>

//               </div>

//             </div>
//           </div>
//         </div>

//         {/* NAME & ROLE (always visible) */}
//         <h2 className="text-xl font-bold text-blue-700 text-center">
//           {name}
//         </h2>

//         <p className="text-gray-500 text-sm text-center">
//           {role}
//         </p>

//       </div>
//     </div>
//   );
// }
import Image from "next/image";
import { Linkedin, Instagram, Github } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface FlipTeamCardProps {
  name: string;
  role: string;
  image: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  githubUrl?: string;
}

export function ShadcnFlipTeamCard({
  name,
  role,
  image,
  linkedinUrl = "#",
  instagramUrl = "#",
  githubUrl = "#",
}: FlipTeamCardProps) {
  return (
    <div className="w-[260px] h-[380px]">

      <Card className="w-full h-full border-2 border-blue-600 shadow-lg">
        <CardContent className="flex flex-col items-center p-5">

          {/* ===== FLIP IMAGE SECTION ===== */}
          <div className="w-[220px] h-[240px] mb-4">

            <div className="perspective-1000 w-full h-full group">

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

                  <TooltipProvider>
                    <div className="flex gap-4">

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <a href={linkedinUrl} target="_blank">
                              <Linkedin className="text-white" />
                            </a>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>LinkedIn</TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <a href={instagramUrl} target="_blank">
                              <Instagram className="text-white" />
                            </a>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Instagram</TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <a href={githubUrl} target="_blank">
                              <Github className="text-white" />
                            </a>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>GitHub</TooltipContent>
                      </Tooltip>

                    </div>
                  </TooltipProvider>

                </div>

              </div>
            </div>
          </div>

          {/* NAME & ROLE */}
          <h2 className="text-xl font-bold text-blue-700 text-center">
            {name}
          </h2>

          <p className="text-gray-500 text-sm text-center">
            {role}
          </p>

        </CardContent>
      </Card>
    </div>
  );
}
