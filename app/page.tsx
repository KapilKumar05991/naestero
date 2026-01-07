import Categories from "@/components/landing/categories";
import Banner from "@/components/landing/banner";
import Heading from "@/components/landing/heading";
import SearchBar from "@/components/navbar/search-bar";
import Link from "next/link";
import WhyChooseUs from "@/components/landing/why-choose-us";
import BusinessPromotion from "@/components/landing/business-promotion";

const majorCities = [
  {
    image: '/assets/new-delhi.png',
    city: "New Delhi",
    slug: "new-delhi"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Mumbai",
    slug: "mumbai"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Banglore",
    slug: "banglore"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Chennai",
    slug: "chennai"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Hyderabad",
    slug: "hyderabad"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Pune",
    slug: "pune"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Jaipur",
    slug: "jaipur"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Ahmedabad",
    slug: "ahmedabad"
  },
  {
    image: '/assets/new-delhi.png',
    city: "Amritsar",
    slug: "amritsar"
  },

]

export default function Home() {
  return (
    <div>
      <section className="text-center p-4 space-y-4 bg-[#F3F3F3]">
        <h1 className="text-4xl font-semibold">India’s No #1 Ai based Local Search Engine</h1>
        <h2 className="text-2xl">Search from millions of verified businesses near you</h2>
        <SearchBar />
      </section>

      <Banner />

      <section id="major-cities" className="container mx-auto p-4 md:px-12">
        <Heading title="Discover Major Cities" />
        <div className="grid gap-4 sm:gap-6 grid-cols-4 sm:grid-cols-6 md:grid-cols-9">
          {majorCities.map((city,index) => (
            <Link className="relative group rounded-sm overflow-hidden size-18 lg:size-32" key={index} href={city.slug}>
              <img className="rounded-sm transition-all ease-in-out hover:scale-125" src={city.image} alt={city.city} />
              <span className="text-sm break-all group-hover:font-semibold md:text-base absolute left-2 md:left-4 bottom-2 text-white">{city.city}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="popular" className="container mx-auto p-4 md:px-12">
          <Heading title={`Popular in Mumbai`} />
          <Categories/>
      </section>

      <section id="why-choose-us" className="container mx-auto p-4 md:px-12">
          <Heading title="Why Choose Us?"/>
          <WhyChooseUs/>
      </section>

      <section id="grow-business" className="container mx-auto p-4 md:px-12">
          <Heading title="Grow Your Business with Naestero"/>
          <BusinessPromotion/>
      </section>
    </div>
  );
}