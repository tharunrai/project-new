import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { TeamMember } from '@/types/Team';
import { Linkedin, Instagram, Github } from 'lucide-react';

interface TeamCardProps extends TeamMember {}

export function TeamCard({ 
  name, 
  role, 
  image, 
  linkedinUrl, 
  instagramUrl, 
  githubUrl 
}: TeamCardProps) {
  // Get initials for avatar fallback
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="group perspective-1000">
      <Card className="relative w-full max-w-[280px] mx-auto bg-gradient-to-br from-white via-blue-50/30 to-white border-2 border-gray-200 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 ease-out hover:shadow-2xl hover:shadow-[#0a54a5]/20 hover:scale-105 hover:-translate-y-2 hover:border-[#0a54a5] hover:bg-gradient-to-br hover:from-white hover:via-blue-100/50 hover:to-blue-50/30">
        {/* Animated gradient overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a54a5]/10 via-[#0a54a5]/10 to-[#0a54a5]/10 animate-gradient-shift" />
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute -inset-full top-0 group-hover:animate-shine bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
        </div>

        <CardContent className="relative p-8 flex flex-col items-center z-10">
          {/* Profile Image with animated border */}
          <div className="relative mb-6 group/avatar">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a54a5] via-[#0a54a5] to-[#0a54a5] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg scale-110 group-hover:animate-pulse" />
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a54a5] via-[#0a54a5] to-[#0a54a5] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-[3px] group-hover:animate-spin-slow">
                <div className="w-full h-full bg-white rounded-full" />
              </div>
              <Avatar className="w-36 h-36 border-4 border-white shadow-xl group-hover:shadow-2xl transition-all duration-500 relative z-10 ring-4 ring-blue-100 group-hover:ring-[#0a54a5]/40 group-hover:ring-offset-4 group-hover:ring-offset-blue-50">
                <AvatarImage 
                  src={image} 
                  alt={name}
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <AvatarFallback className="bg-gradient-to-br from-[#0a54a5] to-[#004a9a] text-white text-2xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>

          {/* Role Badge */}
          <Badge 
            variant="secondary" 
            className="mb-3 bg-gradient-to-r from-[#0a54a5] to-[#004a9a] text-white border-0 px-4 py-1 text-xs font-semibold shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300"
          >
            {role}
          </Badge>

          {/* Name */}
          <h3 className="font-['Outfit'] font-bold text-[#0a54a5] text-xl text-center mb-6 line-clamp-2 min-h-[56px] group-hover:scale-110 group-hover:text-white group-hover:drop-shadow-[0_2px_8px_rgba(10,84,165,0.8)] transition-all duration-300">
            {name}
          </h3>

          {/* Social Icons - Animated on hover */}
          <div className="flex gap-4 items-center">
            {/* LinkedIn */}
            <a 
              href={linkedinUrl || "#"} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group/social relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#0a54a5] to-[#004a9a] flex items-center justify-center shadow-md hover:shadow-xl hover:shadow-[#0a54a5]/50 transition-all duration-300 hover:scale-125 hover:-translate-y-1 hover:rotate-6"
              aria-label="LinkedIn Profile"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover/social:opacity-20 rounded-xl transition-opacity duration-300" />
              <Linkedin className="w-5 h-5 text-white relative z-10" />
            </a>

            {/* Instagram */}
            <a 
              href={instagramUrl || "#"} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group/social relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#0a54a5] via-[#0a54a5] to-[#004a9a] flex items-center justify-center shadow-md hover:shadow-xl hover:shadow-[#0a54a5]/50 transition-all duration-300 hover:scale-125 hover:-translate-y-1 hover:rotate-6"
              aria-label="Instagram Profile"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover/social:opacity-20 rounded-xl transition-opacity duration-300" />
              <Instagram className="w-5 h-5 text-white relative z-10" />
            </a>

            {/* GitHub */}
            <a 
              href={githubUrl || "#"} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group/social relative w-11 h-11 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center shadow-md hover:shadow-xl hover:shadow-gray-700/50 transition-all duration-300 hover:scale-125 hover:-translate-y-1 hover:rotate-6"
              aria-label="GitHub Profile"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover/social:opacity-20 rounded-xl transition-opacity duration-300" />
              <Github className="w-5 h-5 text-white relative z-10" />
            </a>
          </div>
        </CardContent>

        {/* Decorative corner accents */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#0a54a5]/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-[#0a54a5]/20 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Card>
    </div>
  );
}
