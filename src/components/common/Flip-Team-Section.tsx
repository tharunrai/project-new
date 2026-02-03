// import { FlipTeamCard } from "./Flip-Team-Card";

// export default function FlipTeamSection() {

//   const members = [
//     {
//       name: "Amog",
//       role: "Captain",
//       image: "/assets/images/amog.jpg",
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
//     }
//   ];

//   return (
//     <div className="
//       grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
//       gap-10 place-items-center
//     ">
//       {members.map((member, index) => (
//         <FlipTeamCard key={index} {...member} />
//       ))}
//     </div>
//   );
// }
// import { FlipTeamCard } from "./Flip-Team-Card";

// const TEAM_MEMBERS = [
//   {
//     name: "Amog",
//     role: "Captain",
//     image: "/assets/images/amog.jpg",
//     linkedinUrl: "https://linkedin.com",
//     instagramUrl: "https://instagram.com",
//     githubUrl: "https://github.com",
//   },
//   {
//     name: "Shayaan Fayaz",
//     role: "Secretary",
//     image: "/assets/images/shayaan.jpg",
//     linkedinUrl: "https://linkedin.com",
//     instagramUrl: "https://instagram.com",
//     githubUrl: "https://github.com",
//   },
//   {
//     name: "Ranjith",
//     role: "Robotics Head",
//     image: "/assets/images/ranjith.webp",
//     linkedinUrl: "https://linkedin.com",
//     instagramUrl: "https://instagram.com",
//     githubUrl: "https://github.com",
//   },
//   {
//     name: "Anvitha",
//     role: "Developer",
//     image: "/assets/images/anvitha.jpg",
//     linkedinUrl: "https://linkedin.com",
//     instagramUrl: "https://instagram.com",
//     githubUrl: "https://github.com",
//   }
// ];

// export default function FlipTeamSection() {
//   return (
//     <section className="py-12 flex justify-center items-center">
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 place-items-center">
//         {TEAM_MEMBERS.map((member, index) => (
//           <FlipTeamCard key={`${member.name}-${index}`} {...member} />
//         ))}
//       </div>
//     </section>
//   );
// }
import { FlipTeamCard } from "@/components/common/Flip-Team-Card";

export default function FlipTeamSection() {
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
    <div
      className="
        grid grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-10
        place-items-center
      "
    >
      {members.map((member, index) => (
        <FlipTeamCard key={index} {...member} />
      ))}
    </div>
  );
}
