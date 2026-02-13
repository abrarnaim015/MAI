import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactInformationSection } from "@/components/sections/ContactInformationSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        {/* Contact Section: Two Column Layout */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Left Column: Contact Information */}
              <div>
                <ContactInformationSection />
              </div>
              {/* Right Column: Contact Form */}
              <div>
                <ContactFormSection />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
