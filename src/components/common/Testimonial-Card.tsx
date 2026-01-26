import Image from 'next/image';

interface TestimonialCardProps {
  name: string;
  role?: string;
  testimonial: string;
  image?: string;
}

export function TestimonialCard({ name, role, testimonial, image }: TestimonialCardProps) {
  return (
    <div className="h-[294px] w-[212px]" data-name="Testimonial Card">
      <div className="relative h-full w-full">
        {/* Card Background */}
        <div className="absolute inset-[3.4%_0_-10.2%_5.66%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 200 314">
            <path 
              d="M1 20C1 9.50659 9.50659 1 20 1H180C190.493 1 199 9.50659 199 20V294C199 304.493 190.493 313 180 313H20C9.50659 313 1 304.493 1 294V20Z" 
              fill="white" 
              stroke="black" 
              strokeWidth="2" 
            />
          </svg>
        </div>

        {/* Testimonial Text */}
        <div className="absolute font-['Outfit',sans-serif] font-normal leading-[normal] left-[112px] text-[11px] text-black text-center top-[118px] translate-x-[-50%] w-[172px]">
          <p className="css-4hzbpn">{testimonial}</p>
        </div>

        {/* Profile Circle Backgrounds */}
        <div className="absolute inset-[0_71.7%_79.59%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
            <circle cx="30" cy="30" fill="white" r="29" stroke="black" strokeWidth="2" />
          </svg>
        </div>

        <div className="absolute left-[77px] size-[70px] top-[41px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
            <circle cx="35" cy="35" fill="white" r="34.5" stroke="black" />
          </svg>
        </div>

        {/* User Image */}
        <div className="absolute left-[87px] size-[50px] top-[51px] overflow-hidden rounded-full">
          {image ? (
            <Image src={image} alt={name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-300" />
          )}
        </div>

        {/* Quote Icon */}
        <div className="absolute bg-[#0a54a5] inset-[-1.7%_71.7%_77.89%_-5.19%] rounded-full flex items-center justify-center">
          <span className="text-white text-4xl">&quot;</span>
        </div>

        {/* Name */}
        <p className="absolute font-['Outfit',sans-serif] font-semibold left-[112px] text-[13px] text-[#0a54a5] text-center top-[240px] translate-x-[-50%] uppercase">
          {name}
        </p>

        {/* Role */}
        {role && (
          <p className="absolute font-['Outfit',sans-serif] font-normal left-[112px] text-[11px] text-[rgba(0,0,0,0.7)] text-center top-[260px] translate-x-[-50%]">
            {role}
          </p>
        )}
      </div>
    </div>
  );
}
