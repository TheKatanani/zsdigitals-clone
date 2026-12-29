import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PlatformsMarquee } from "@/components/PlatformsMarquee";
import { WhyUsSection } from "@/components/WhyUsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BottomCtaSection } from "@/components/BottomCtaSection";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="relative min-h-screen bg-[#050508] text-white">
      <ScrollProgress />
      <Header locale={locale} />
      <main>
        <HeroSection />
        <ServicesSection />
        <PlatformsMarquee />
        <WhyUsSection />
        <TestimonialsSection />
        <BottomCtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
