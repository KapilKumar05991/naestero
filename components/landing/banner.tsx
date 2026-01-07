"use client"
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "../ui/carousel";
import { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay"
import { cn } from "@/lib/utils";

export default function Banner() {
    const [api, setApi] = useState<CarouselApi>()
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        if (!api) { return }
        setCurrent(api.selectedScrollSnap())

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap())
        })
    }, [api])
    return (
        <div className="container mx-auto p-4 md:px-12">
            <div className='mx-auto flex flex-wrap md:flex-nowrap gap-2 md:gap-4  md:h-80 '>
                <div className='md:w-1/2 h-full'>
                    <Carousel plugins={[
                        Autoplay({
                            delay: 4000
                        })
                    ]} setApi={setApi}
                        className="h-full relative min-w-full max-w-2xl">
                        <CarouselContent>
                            {Array.from({ length: 5 }).map((_, index) => (
                                <CarouselItem key={index}>
                                    <div className="rounded-sm h-80 w-full overflow-hidden">
                                        <img
                                            className='h-full w-full object-cover'
                                            alt='banner'
                                            src={`https://picsum.photos/800/400?random=${index + 1}`}
                                        />
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="left-4 text-white border-none bg-black/40" />
                        <CarouselNext className="right-4 text-white border-none bg-black/40" />
                        <div className="absolute left-[42%] flex gap-2 bottom-4">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <div key={index} className={cn("p-1.25 rounded-full opacity-50", `${index == current ? "bg-black/80" : "bg-black/40"}`)}></div>
                            ))}
                        </div>
                    </Carousel>
                </div>
                <div className="md:w-1/2 h-40 md:h-full flex gap-2 lg:gap-4 items-center">
                    <div className='relative rounded-sm w-1/3 h-full overflow-hidden'>
                        <img
                            className='rounded-sm w-full h-full object-cover'
                            alt='banner'
                            src="https://picsum.photos/800/400?random=6"
                        />
                        <Button size={"sm"} className="bg-transparent brightness-110 inset-shadow-xs inset-shadow-white/50 shadow-white shadow-xs backdrop-blur-xs hover:bg-tansparent absolute -left-16 hover:-left-1.5 bottom-4">Explore <ChevronRight /></Button>
                    </div>
                    <div className='-rounded-sm relative w-1/3 h-full overflow-hidden'>
                        <img
                            className='rounded-sm w-full h-full object-cover'
                            alt='banner'
                            src="https://picsum.photos/800/400?random=7"
                        />
                        <Button size={"sm"} className="bg-transparent brightness-110 inset-shadow-xs inset-shadow-white/50 shadow-white shadow-xs backdrop-blur-xs hover:bg-tansparent absolute -left-16 hover:-left-1.5 bottom-4">Explore <ChevronRight /></Button>
                    </div>
                    <div className='relative rounded-sm w-1/3 h-full overflow-hidden'>
                        <img
                            className='rounded-xs w-full h-full object-cover'
                            alt='banner'
                            src="https://picsum.photos/800/400?random=8"
                        />
                        <Button size={"sm"} className="bg-transparent brightness-110 inset-shadow-xs inset-shadow-white/50 shadow-white shadow-xs backdrop-blur-xs hover:bg-tansparent absolute -left-16 hover:-left-1.5 bottom-4">Explore <ChevronRight /></Button>
                    </div>
                </div>
            </div>
        </div>

    );
}