import { notFound, redirect } from "next/navigation"
import prisma from "@/lib/prisma"
import BusinessCard from "@/components/business-card"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"
import PromoBar from "@/components/promo-bar"
import { Business } from "@/app/generated/prisma/client"
import { getListings } from "@/services/listing-service"

interface SearchPageProps {
  params: Promise<{
    city: string
    slug: string
  }>
}

export default async function SearchPage({ params }: SearchPageProps) {
  const { city, slug } = await params

  const cityText = city.replaceAll('-', ' ')
  const arr = slug.split('-in-')
  const category = arr[0]
  const area = arr.length > 1 ? arr[1].replaceAll('-', ' ') : ''

  const businesses = await getListings(slug, city)

  return (
    <div className="min-h-screen">
      <div className="p-4 md:px-10">
        <PromoBar category="restaurants" city={cityText} />
      </div>
      <main className="flex gap-6 px-4 md:px-10">
        {/* LEFT */}
        <div className="w-full lg:w-3/4">
          {/* Breadcrumb */}
          <Breadcrumb className="mb-2">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">
                  {cityText}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#">
                  {category + ' in ' + cityText}
                </BreadcrumbLink>
              </BreadcrumbItem>
              {area &&
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {category + ' in ' + area}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              }
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  {businesses.length} Listings
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h1 className="mb-5 text-2xl font-semibold text-gray-900">
            {category} in {area || cityText}
          </h1>

          <div className="space-y-6">
            {businesses.length === 0 ? (
              <Card className="rounded-lg border p-10 text-center">
                <p className="text-xl font-semibold">
                  No listings found for Listing in {cityText}
                </p>
                <p className="mt-2 text-muted-foreground">
                  Try a different city or category.
                </p>
              </Card>
            ) : (
              businesses.map((business) => (
                <BusinessCard key={business.id} business={business} />
              ))
            )}
          </div>
        </div>

        {/* RIGHT */}
        <aside className="hidden lg:block flex-1">
          <Card className="mt-20">
            <CardContent className="p-4">
              <form className="flex flex-col gap-3">
                <Input placeholder="Full Name" />
                <Input placeholder="Mobile Number" />
                <Button className="flex items-center gap-2">
                  <Send size={16} />
                  Send Enquiry
                </Button>
              </form>
            </CardContent>
          </Card>
        </aside>
      </main>
    </div>
  )
}
