import Bleed from "@/components/sections/Bleed";
import Contact from "@/components/sections/Contact";
import Curtain from "@/components/sections/Curtain";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Mission from "@/components/sections/Mission";
import Nav from "@/components/sections/Nav";
import Pillars from "@/components/sections/Pillars";
import Story from "@/components/sections/Story";
import Values from "@/components/sections/Values";
import Vision from "@/components/sections/Vision";

/**
 * The page reads as a walk through alternating rooms: ink, canvas, ink, sand.
 * Every cut between them is hard — no gradient blends, no seams.
 */
export default function Home() {
  return (
    <>
      <Curtain />
      <Nav />
      <main>
        <Hero />
        <Story />
        <Mission />

        <div className="bg-sand">
          <Bleed
            plates={[
              {
                src: "/images/black2.jpg",
                alt: "مشروع سكني قيد التنفيذ عند الغروب تحيط به الرافعات",
              },
              {
                src: "/images/black4.jpg",
                alt: "ممر سكني قيد الإنشاء يصطف على جانبيه النخيل",
              },
            ]}
            caption="من الفكرة إلى الواقع — مشاريع قيد التنفيذ في الرياض"
          />
        </div>

        <Vision />
        <Values />
        <Pillars />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
