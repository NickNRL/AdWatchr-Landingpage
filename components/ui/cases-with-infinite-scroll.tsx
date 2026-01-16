"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

function Case() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent((prev) => prev + 1);
      }
    }, 2000); // Slower scroll for better visibility

    return () => clearInterval(interval);
  }, [api, current]);

  // Company logos from the client logos folder
  const companies = [
    { name: "Dore & Rose", logo: "/logos/doreandrose.png" },
    { name: "L&S Pros", logo: "/logos/l&s logo transparent.png" },
    { name: "Temu", logo: "/logos/temu-logo-0.webp" },
    { name: "Client 1", logo: "/logos/image.png" },
    { name: "Client 2", logo: "/logos/image (1).png" },
    { name: "Client 3", logo: "/logos/333025929_1147178172642070_1898045746417534997_n.jpg" },
  ];

  return (
    <div className="w-full py-12 md:py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-8 md:gap-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl tracking-tight font-bold text-white text-left max-w-2xl">
            Trusted by thousands of businesses worldwide
          </h2>
          <Carousel 
            setApi={setApi} 
            className="w-full"
            opts={{
              align: "start",
              loop: true,
              slidesToScroll: 1,
            }}
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {companies.map((company, index) => (
                <CarouselItem 
                  key={index} 
                  className="pl-2 md:pl-4 basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <div className="flex rounded-xl aspect-square bg-gradient-to-br from-dark-surface/80 to-dark-surface/40 border border-purple-primary/20 hover:border-purple-primary/40 items-center justify-center p-4 md:p-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-primary/10 group">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={company.logo}
                        alt={company.name}
                        fill
                        className="object-contain p-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                        sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 16vw"
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
}

export { Case };

