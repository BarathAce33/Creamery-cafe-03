import { Seo } from "@/components/shared/Seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { StorySection } from "@/components/sections/StorySection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { MenuPreviewSection } from "@/components/sections/MenuPreviewSection";
import { SignatureSection } from "@/components/sections/SignatureSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhatsAppOrderSection } from "@/components/sections/WhatsAppOrderSection";
import { GalleryPreviewSection } from "@/components/sections/GalleryPreviewSection";
import { GoogleMapSection } from "@/components/sections/GoogleMapSection";
import { InstagramSection } from "@/components/sections/InstagramSection";

export function HomePage() {
  return (
    <>
      <Seo
        title="Creamery Café | Crafted with Passion. Served with Happiness. — Coimbatore"
        description="Creamery Café Peelamedu, Coimbatore — premium handcrafted milkshakes, artisanal coffee, ice creams, desserts & snacks. Reserve a table or order directly on WhatsApp."
      />
      <HeroSection />
      <MarqueeStrip />
      <StorySection />
      <FeaturesSection />
      <MenuPreviewSection />
      <SignatureSection />
      <ExperienceSection />
      <TestimonialsSection />
      <GalleryPreviewSection />
      <WhatsAppOrderSection />
      <GoogleMapSection />
      <InstagramSection />
    </>
  );
}