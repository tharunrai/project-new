import Image from 'next/image';

interface TeamCardProps {
  name?: string;
  role?: string;
  image?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  githubUrl?: string;
}

export function TeamCard({ 
  name = "NAME", 
  role = "ROLE", 
  image, 
  linkedinUrl, 
  instagramUrl, 
  githubUrl 
}: TeamCardProps) {
  return (
    <div className="h-[284px] overflow-clip w-[200px]" data-name="CARD">
      <div className="relative bg-white border-2 border-black border-solid h-full rounded-[10px]">
        {/* Image */}
        <div className="absolute aspect-[200/200] bg-[#d9d9d9] left-[15%] right-[15%] top-[31px] overflow-hidden">
          {image ? (
            <Image src={image} alt={name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-200" />
          )}
        </div>

        {/* Name */}
        <p className="absolute css-4hzbpn font-['Outfit',sans-serif] font-medium leading-[normal] left-[28%] right-[28%] text-[#0a54a5] text-[25px] text-center top-[180px]">
          {name}
        </p>

        {/* Role */}
        <p className="absolute css-4hzbpn font-['Outfit',sans-serif] font-medium leading-[normal] left-[36.5%] right-[37%] text-[17px] text-[rgba(0,0,0,0.5)] text-center top-[208px]">
          {role}
        </p>

        {/* Social Icons */}
        <div className="absolute aspect-[30/30] left-[18.5%] right-[66.5%] top-[234px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
            <circle cx="15" cy="15" fill="#0A54A5" r="15" />
          </svg>
          <a href={linkedinUrl || "#"} target="_blank" rel="noopener noreferrer" className="absolute inset-[20%]">
            <div className="relative w-full h-full">
              <Image src="/assets/images/linkedin-icon.png" alt="LinkedIn" fill className="object-contain" />
            </div>
          </a>
        </div>

        <div className="absolute aspect-[30/30] left-[42.5%] right-[42.5%] top-[234px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
            <circle cx="15" cy="15" fill="#0A54A5" r="15" />
          </svg>
          <a href={instagramUrl || "#"} target="_blank" rel="noopener noreferrer" className="absolute inset-[20%]">
            <div className="relative w-full h-full">
              <Image src="/assets/images/instagram-icon-white.png" alt="Instagram" fill className="object-contain" />
            </div>
          </a>
        </div>

        <div className="absolute aspect-[30/30] left-[66.5%] right-[18.5%] top-[234px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
            <circle cx="15" cy="15" fill="#0A54A5" r="15" />
          </svg>
          <a href={githubUrl || "#"} target="_blank" rel="noopener noreferrer" className="absolute inset-[20%]">
            <div className="relative w-full h-full">
              <Image src="/assets/images/github-icon.png" alt="GitHub" fill className="object-contain" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
