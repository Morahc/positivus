import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";
import React from "react";

import SectionLayout from "../layout/section-layout";
import { Button } from "../ui/button";

const testimonials = [
  {
    author: "John Smith",
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  },
  {
    author: "Jane Doe",
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  },
  {
    author: "Emily William",
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  },
];

export default function Testimonials() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [, setCurrent] = React.useState(0);
  const [, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <SectionLayout
      id="testimonials"
      title="Testimonials"
      text="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital
          Marketing Services"
    >
      <div className="rounded-4xl bg-dark overflow-hidden py-6 lg:py-17">
        <Carousel
          setApi={setApi}
          opts={{
            align: "center",
          }}
          className="w-full flex flex-col gap-y-4 lg:gap-y-10 px-6 lg:px-10"
        >
          <CarouselContent className="gap-20">
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.author}
                className="lg:basis-1/2 space-y-10 lg:space-y-6"
              >
                <div className="relative p-12 border border-primary rounded-2xl text-white">
                  <p>{testimonial.text}</p>
                  <div className="absolute -bottom-4 left-8 w-8 h-8 bg-dark border-r border-b border-primary rotate-45"></div>
                </div>
                <div>
                  <h4 className="text-primary">{testimonial.author}</h4>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex self-center items-center gap-6">
            <Button
              variant="link"
              disabled={!api?.canScrollPrev()}
              onClick={() => {
                api?.scrollPrev();
              }}
            >
              <ArrowLeftCircle className="size-5" />
            </Button>

            <Button
              variant="link"
              disabled={!api?.canScrollNext()}
              onClick={() => {
                api?.scrollNext();
              }}
            >
              <ArrowRightCircle className="size-5" />
            </Button>
          </div>
        </Carousel>
      </div>
    </SectionLayout>
  );
}
