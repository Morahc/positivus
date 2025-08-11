import Marquee from "react-fast-marquee";

import Header from "@/components/header";
import { Button } from "@/components/ui/button";

const partners = [
  {
    src: "/images/amazon.png",
    alt: "Amazon",
  },
  {
    src: "/images/dribble.png",
    alt: "Dribble",
  },
  {
    src: "/images/hubspot.png",
    alt: "Hubspot",
  },
  {
    src: "/images/notion.png",
    alt: "Notion",
  },
  {
    src: "/images/netflix.png",
    alt: "Netflix",
  },
  {
    src: "/images/zoom.png",
    alt: "Zoom",
  },
];

export default function Hero() {
  return (
    <section className="space-y-9 lg:space-y-17.5" id="home">
      <Header />
      <div className="flex justify-between gap-20 pt-24 lg:pt-36">
        <div className="space-y-5 lg:space-y-9 flex-1">
          <h1>Navigating the digital landscape for success</h1>
          <p>
            Our digital marketing agency helps businesses grow and succeed online through a range of
            services including SEO, PPC, social media marketing, and content creation.
          </p>
          <Button>Book a consultation</Button>
        </div>

        <div className="flex-1 hidden lg:block">
          <img className="w-full h-full" src="/images/Illustration.png" alt="Illustration" />
        </div>
      </div>

      <div className="w-full">
        <Marquee play={true} pauseOnHover={true} speed={80}>
          <div className="flex items-center gap-12 px-4">
            {partners.map((partner, index) => (
              <img
                key={`partner-${index}`}
                className="h-18 w-auto object-contain flex-shrink-0 grayscale"
                src={partner.src}
                alt={partner.alt}
              />
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
