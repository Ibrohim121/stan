export type SocialIconName = "Instagram" | "Mail";

export type SocialLink = {
  platform: "instagram" | "email";
  url: string;
  icon: SocialIconName;
};

export type ProfileData = {
  name: string;
  username: string;
  avatar: string;
  socialLinks: SocialLink[];
};

export const profileData: ProfileData = {
  name: "Ibrohim",
  username: "zafarovich.121",
  avatar:
    "https://customer-assets.emergentagent.com/job_b47e285a-f6ac-4577-b446-9ddbaf0eedda/artifacts/5pc39bdl_IMG_20250625_125427.jpg",
  socialLinks: [
    {
      platform: "instagram",
      url: "https://www.instagram.com/zafarovich.121",
      icon: "Instagram",
    },
    {
      platform: "email",
      url: "mailto:igofurjonov229@gmail.com",
      icon: "Mail",
    },
  ],
};

export const products: unknown[] = [];

export const linkItems: unknown[] = [];

export const affiliateLinks: unknown[] = [];

export const footerLinks: unknown[] = [];
