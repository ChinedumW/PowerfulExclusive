import { HeroSection } from "@/components/home/HeroSection";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { NewArrivals } from "@/components/home/NewArrivals";
import { DesignerSpotlight } from "@/components/home/DesignerSpotlight";
import { VIPBanner } from "@/components/home/VIPBanner";
import { TrustBadges } from "@/components/home/TrustBadges";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { MOCK_PRODUCTS, MOCK_COLLECTIONS, MOCK_DESIGNERS } from "@/lib/mockData";

export default function HomePage() {
  const newArrivals = MOCK_PRODUCTS.filter((p) => p.isNewArrival);
  const featuredProducts = MOCK_PRODUCTS.filter((p) => p.isFeatured);

  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturedCollections collections={MOCK_COLLECTIONS} />
        <NewArrivals products={newArrivals} />
        <VIPBanner />
        <DesignerSpotlight designers={MOCK_DESIGNERS} />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
