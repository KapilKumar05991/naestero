"use client"

import Link from "next/link"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import {
  MapPin,
  Phone,
  Star,
  MessageSquare,
  MessageCircleCodeIcon,
} from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel"
import { useSearchStore } from "@/store/search-store"

interface BusinessCardProps {
  business: any
}

export default function BusinessCard({ business }: BusinessCardProps) {
  const  {
    location
  } = useSearchStore(state => state)

  

  const reviews = business.review ?? []
  const totalRating = reviews.length

  const averageRating =
    totalRating > 0
      ? (
        reviews.reduce(
          (acc: number, curr: any) => acc + curr.rating,
          0
        ) / totalRating
      ).toFixed(1)
      : null

  return (
    <Card className="p-3 flex gap-2 flex-col md:flex-row">
      {/* Carousel */}
      <div className='md:w-1/4 h-full'>
        <Carousel className="h-full w-full">
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                <div className="rounded-lg h-60 w-full overflow-hidden">
                  <img
                    className='h-full w-full object-cover'
                    alt='banner'
                    src={`https://picsum.photos/800/400?random=${index + 1}`}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </div>

      {/* Content */}
      <CardContent className="space-y-3 p-4">
        <Link href={`/${location.city}/${business.slug}/${business.id}`}>
          <h2 className="text-xl mb-2 md:text-2xl font-semibold hover:text-blue-500 transition-colors">
            {business.name}
          </h2>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-4">
          {averageRating ? (
            <>
              <span className="flex items-center  gap-1 rounded-md bg-green-600 px-2 py-0.5 text-sm font-semibold text-white">
                <Star fill="gold" color="gold" size={20} />
                <span className="ml-0.5">{averageRating}</span>
              </span>
              <span className="text-sm text-muted-foreground">
                {totalRating} Reviews
              </span>
            </>
          ) : (
            <span className="text-sm text-muted-foreground">
              No reviews yet
            </span>
          )}
        </div>

        {/* Address */}
        <p className="flex gap-1 font-semibold  line-clamp-1">
          <MapPin className="mt-0.5" />
          <span>
            {business.location?.address},{" "}
            {business.location?.area?.name},{" "}
            {business.location?.city?.name} –{" "}
            {business.location?.area?.pincode}
          </span>
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Free Wifi</Badge>
          <Badge variant="secondary">AC Rooms</Badge>
          <Badge variant="secondary">Room Service</Badge>
          <Badge variant="secondary">Grade A</Badge>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-2">
          <Button className="bg-green-600 hover:bg-green-700 gap-2">
            <Phone className="animate-bounce ease-in-out" size={16} />
            {business.contact?.phone}
          </Button>

          <Button variant="outline" className="gap-2">
            <MessageCircleCodeIcon size={16} />
            WhatsApp
          </Button>

          <Button className="bg-blue-500 hover:bg-blue-600 gap-2">
            <MessageSquare size={16} />
            Get Best Deal
          </Button>
        </div>
      </CardContent>
    </Card >
  )
}
