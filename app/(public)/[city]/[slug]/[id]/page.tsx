import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import {
  MapPin,
  Phone,
  MessageSquare,
  Star,
  Share2,
  Users,
  Navigation,
  MessageCircle,
} from "lucide-react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { getBusiness } from "@/services/listing-service"
import Link from "next/link"


interface BusinessPageProps {
  params: Promise<{
    city: string
    slug: string
    id: string
  }>
}

export default async function BusinessPage({ params }: BusinessPageProps) {
  const { city, slug, id } = await params

  const business = await getBusiness(id)

  if (!business) {
    notFound()
  }

  const cityText = city.replace(/%20/g, " ")
  const slugText = slug.replaceAll('-', ' in ').replace(/%20/g, " ")

  const reviews = business.review || []
  const totalRating = reviews.length
  const averageRating =
    totalRating > 0
      ? (
        reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalRating
      ).toFixed(1)
      : null

  return (
    <div className="container p-2 md:px-10">
      <div className="">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">
                {cityText}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">
                {slugText}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {business.name}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <main className="">
        {/* HEADER CARD */}
        <Card className="py-0 gap-1 overflow-hidden">
          <div className="h-[220px] flex gap-1">
            <div className="w-full md:w-1/2">
              <img className="h-full w-full bg-muted" src="/next.svg" />
            </div>
            <div className="hidden md:block w-1/4">
              <img className="h-full w-full bg-muted" src="/next.svg" />
            </div>
            <div className="hidden md:block w-1/4">
              <img className="h-full w-full bg-muted" src="/next.svg" />
            </div>
          </div>

          <CardContent className="space-y-3 pb-6">
            <h1 className="text-2xl font-semibold">{business?.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-4">
              {averageRating ? (
                <>
                  <span className="flex items-center gap-1 rounded-md bg-green-600 px-2 py-0.5 text-sm font-semibold text-white">
                    <Star color="gold" fill="gold" size={16} />
                    {averageRating}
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
            <p className="flex gap-1 text-sm text-muted-foreground">
              <MapPin size={20} className="mt-0.5" />
              {business.location?.address},{" "}
              {business.location?.area?.name},{" "}
              {business.location?.city?.name} –{" "}
              {business.location?.area?.pincode}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">AC Room</Badge>
              <Badge variant="secondary">Free Wifi</Badge>
              <Badge variant="secondary">Free Sugar</Badge>
              <Badge variant="secondary">Free Fire</Badge>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button className="gap-2 bg-green-500 hover:bg-green-600">
                <Phone className="animate-bounce ease-in-out" size={16} />
                {business.contact?.phone}
              </Button>

              <Button variant="outline" className="gap-2">
                <MessageCircle size={16} />
                Whatsapp
              </Button>

              <Button className="gap-2">
                <MessageSquare size={16} />
                Get Best Deal
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* CONTENT GRID */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT */}
          <div className="lg:col-span-2">
            <Card className="pt-2">
              <CardContent className="p-0">

                {/* SECTION MENU */}
                <div className="border-b">
                  <nav className="flex gap-6 overflow-x-auto px-6 py-3 text-sm font-medium">
                    {[
                      { label: "Overview", id: "overview" },
                      { label: "Services", id: "services" },
                      { label: "Quick Info", id: "info" },
                      { label: "Photos", id: "photos" },
                      { label: "Explore", id: "explore" },
                      { label: "Reviews", id: "reviews" },
                    ].map((item) => (
                      <Link href={'#' + item.id}
                        key={item.id}
                        className="whitespace-nowrap p-2 rounded-md text-muted-foreground hover:bg-muted hover:text-primary transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* CONTENT SECTIONS */}
                <div className="space-y-12 p-6">

                  {/* OVERVIEW */}
                  <section id="overview" className="scroll-mt-40">
                    <h2 className="text-xl font-semibold mb-2">Overview</h2>
                    <p className="text-muted-foreground">
                      This business offers professional services with a strong focus on
                      quality, customer satisfaction, and affordability. Serving the
                      local area for over 5 years.
                    </p>
                  </section>

                  {/* SERVICES */}
                  <section id="services" className="scroll-mt-40">
                    <h2 className="text-xl font-semibold mb-2">Services</h2>
                    <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                      <li>Home Service & Installation</li>
                      <li>Repair & Maintenance</li>
                      <li>Consultation & Support</li>
                      <li>Emergency Services</li>
                    </ul>
                  </section>

                  {/* QUICK INTRO */}
                  <section id="info" className="scroll-mt-40">
                    <h2 className="text-xl font-semibold mb-2">Quick Intro</h2>
                    <p className="text-muted-foreground">
                      Known for timely delivery and expert professionals, this business
                      ensures a smooth and hassle-free experience for customers.
                    </p>
                  </section>

                  {/* PHOTOS */}
                  <section id="photos" className="scroll-mt-40">
                    <h2 className="text-xl font-semibold mb-4">Photos</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                          key={i}
                          className="h-28 rounded-md bg-muted flex items-center justify-center text-sm text-muted-foreground"
                        >
                          Photo {i}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* EXPLORE */}
                  <section id="explore" className="scroll-mt-40">
                    <h2 className="text-xl font-semibold mb-2">Explore</h2>
                    <p className="text-muted-foreground">
                      Explore similar businesses, popular services, and nearby locations
                      offering related solutions.
                    </p>
                  </section>

                  {/* REVIEWS */}
                  <section id="reviews" className="scroll-mt-40">
                    <h2 className="text-xl font-semibold mb-4">Reviews</h2>
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="border rounded-lg p-4 text-sm text-muted-foreground"
                        >
                          ⭐⭐⭐⭐☆ <br />
                          Very good service, professional staff, and reasonable pricing.
                        </div>
                      ))}
                    </div>
                  </section>

                </div>
              </CardContent>
            </Card>
          </div>


          {/* RIGHT */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-0">
              <CardContent className="space-y-4 p-6">
                <h2 className="text-xl font-semibold">Contact</h2>

                <Button variant="ghost" className="gap-2 justify-start w-full">
                  <Phone className="animate-bounce ease-in-out" size={16} />
                  {business.contact?.phone}
                </Button>

                <h2 className="text-xl font-semibold">Address</h2>
                <p className="text-sm text-muted-foreground">
                  {business.location?.address},{" "}
                  {business.location?.area?.name},{" "}
                  {business.location?.city?.name},{" "}
                  {business.location?.state?.name},{" "}
                  {business.location?.country?.name}
                </p>

                <Button variant="ghost" className="gap-2 justify-start w-full">
                  <Star color="black" fill="black" size={16} />
                  Add to favourite
                </Button>

                <Button variant="ghost" className="gap-2 justify-start w-full">
                  <MessageSquare size={16} />
                  {business.contact?.email}
                </Button>

                <Button variant="ghost" className="gap-2 justify-start w-full">
                  <Share2 size={16} />
                  Share
                </Button>

                <Button variant="ghost" className="gap-2 justify-start w-full">
                  <Navigation size={16} />
                  Get Directions
                </Button>

                <Button variant="ghost" className="gap-2 justify-start w-full">
                  <Users size={16} />
                  Join
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
