import type { HeroContent, ContactInfo } from "@/lib/types";

export function getHeroContent(): HeroContent {
    return {
        tagline: "Building Tomorrow's Software Today",
        description:
            "We craft innovative SaaS products and mobile applications that solve real-world problems.",
        ctaText: "Explore Our Work",
        ctaLink: "/portfolio",
        backgroundImage: "/images/hero-bg.jpg",
    };
}

export function getContactInfo(): ContactInfo {
    return {
        address: "8 The Green, Suite B, Dover, DE 19901",
        email: "support@aegontech.dev",
        phone: "+1 (302) 306-9846",
        mapEmbedUrl: `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}&q=8+The+Green+Suite+B,Dover,DE+19901,USA`,
    };
}
