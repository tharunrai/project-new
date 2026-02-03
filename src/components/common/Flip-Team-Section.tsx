
// import { FlipTeamCard } from "@/components/common/Flip-Team-Card";

// export default function FlipTeamSection() {
//   const members = [
//     {
//       name: "Amog",
//       role: "Captain",
//       image: "/assets/images/amog.jpg",
//       linkedinUrl: "#",
//       instagramUrl: "#",
//       githubUrl: "#",
//     },
//     {
//       name: "Shayaan Fayaz",
//       role: "Secretary",
//       image: "/assets/images/shayaan.jpg",
//     },
//     {
//       name: "Ranjith",
//       role: "Robotics Head",
//       image: "/assets/images/ranjith.webp",
//     },
//     {
//       name: "Anvitha",
//       role: "Developer",
//       image: "/assets/images/anvitha.jpg",
//     },
//   ];

//   return (
//     <div
//       className="
//         grid grid-cols-1
//         sm:grid-cols-2
//         md:grid-cols-3
//         lg:grid-cols-4
//         gap-10
//         place-items-center
//       "
//     >
//       {members.map((member, index) => (
//         <FlipTeamCard key={index} {...member} />
//       ))}
//     </div>
//   );
// }
import { ShadcnFlipTeamCard } from "@/components/common/Flip-Team-Card";

export default function ShadcnTeamSection() {

  const members = [
    {
      name: "Amog",
      role: "Captain",
      image: "/assets/images/amog.jpg",
      linkedinUrl: "#",
      instagramUrl: "#",
      githubUrl: "#",
    },
    {
      name: "Shayaan Fayaz",
      role: "Secretary",
      image: "/assets/images/shayaan.jpg",
    },
    {
      name: "Ranjith",
      role: "Robotics Head",
      image: "/assets/images/ranjith.webp",
    },
    {
      name: "Anvitha",
      role: "Developer",
      image: "/assets/images/anvitha.jpg",
    },
  ];

  return (
    <div className="
      grid grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-10
      place-items-center
    ">
      {members.map((member, index) => (
        <ShadcnFlipTeamCard key={index} {...member} />
      ))}
    </div>
  );
}
