export const site = {
  name: "LUC3NTTHINGS",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://luc3ntthings.vercel.app"
  ).replace(/\/$/, ""),
  whatsapp: "6282353701038",
  whatsappDisplay: "+62 823-5370-1038",
  email: "luc3ntthings@gmail.com",
  instagram: "luc3ntthings",
  instagramUrl: "https://instagram.com/luc3ntthings",
  mailchimpAction: process.env.NEXT_PUBLIC_MAILCHIMP_ACTION ?? "",
} as const;
