
import { FlipTeamCard } from "./Flip-Team-Card";

export default function FlipTeamSection() {

  const members = [
    {
      name: "Amog",
      role: "Captain",
      image: "/assets/images/amog.jpg",
      linkedinUrl: "https://linkedin.com",
      instagramUrl: "https://instagram.com",
      githubUrl: "https://github.com",
    },
    {
      name: "Shayaan Fayaz",
      role: "Secretary",
      image: "/assets/images/shayaan.jpg",
      linkedinUrl: "https://linkedin.com",
      instagramUrl: "https://instagram.com",
      githubUrl: "https://github.com",
    },
    {
      name: "Ranjith",
      role: "Robotics Head",
      image: "/assets/images/ranjith.webp",
      linkedinUrl: "https://linkedin.com",
      instagramUrl: "https://instagram.com",
      githubUrl: "https://github.com",
    },
    {
      name: "Anvitha",
      role: "Developer",
      image: "/assets/images/anvitha.jpg",
      linkedinUrl: "https://linkedin.com",
      instagramUrl: "https://instagram.com",
      githubUrl: "https://github.com",
    }
  ];

  return (
    <div
      className="
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
        gap-10 place-items-center
      "
    >
      {members.map((member, index) => (
        <FlipTeamCard key={index} {...member} />
      ))}
    </div>
  );
}
