import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import ContactForm from "@/components/ContactForm";
import YinYangLayout from "@/components/YinYangLayout";
import PhotoGallery from "@/components/PhotoGallery";

export default function Home() {
  return (
    <main className="bg-background min-h-screen selection:bg-amberAccent/30 selection:text-warmText">
      <Hero />
      <YinYangLayout>
        <section id="services">
          <Services />
        </section>
        <section
          id="contact"
          className="py-24 px-6 max-w-6xl mx-auto border-t border-stone-900/40"
        >
          <PhotoGallery />
        </section>
        <section
          id="about"
          className="py-24 px-6 max-w-6xl mx-auto border-t border-stone-900/40"
        >
          <About />
        </section>

        <section
          id="contact"
          className="py-24 px-6 max-w-6xl mx-auto border-t border-stone-900/40"
        >
          <ContactForm />
        </section>
      </YinYangLayout>
    </main>
  );
}
