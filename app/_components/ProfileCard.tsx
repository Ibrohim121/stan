import { Camera, Mail, type LucideIcon } from "lucide-react";
import { profileData, type SocialIconName } from "../_data/storeData";

const iconComponents: Record<SocialIconName, LucideIcon> = {
  Instagram: Camera,
  Mail,
};

export default function ProfileCard() {
  return (
    <div className="flex flex-col items-center py-8 px-4">
      <div className="relative mb-6 h-48 w-48 overflow-hidden rounded-full border-4 border-white shadow-lg transition-transform duration-300 hover:scale-105">
        <img
          src={profileData.avatar}
          alt={profileData.name}
          className="h-full w-full object-cover"
        />
      </div>

      <h1 className="mb-6 text-center text-3xl font-bold text-gray-900">
        {profileData.name}
      </h1>

      <div className="flex items-center justify-center gap-4">
        {profileData.socialLinks.map((social, index) => {
          const IconComponent = iconComponents[social.icon];

          return (
            <a
              key={`${social.platform}-${index}`}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-900 bg-white text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-gray-900 hover:text-white"
              aria-label={social.platform}
            >
              <IconComponent size={20} />
            </a>
          );
        })}
      </div>
    </div>
  );
}
