"use client"

import { useSearchStore } from "@/store/search-store";
import slugGenerator from "@/utils/slug-generator";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";


const categories = [
  {
    id: 1,
    name: "Restaurants",
    icon: "/assets/restaurant.png",
  },
  {
    id: 2,
    name: "Hotels",
    icon: "/assets/hotel.png",
  },
  {
    id: 3,
    name: "Beauty & Spa",
    icon: "/assets/spa.png",
  },
  {
    id: 4,
    name: "Education",
    icon: "/assets/education.png",
  },
  {
    id: 5,
    name: "Hospital",
    icon: "/assets/repair.png",
  },
  {
    id: 6,
    name: "Rentel Services",
    icon: "/assets/property.png",
  },
  {
    id: 7,
    name: "Gym",
    icon: "/assets/gym.png",
  },
  {
    id: 8,
    name: "Repair Service",
    icon: "/assets/repair.png",
  }
];

export default function Categories() {
  const {
    location
  } = useSearchStore(state => state)
  return (

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Link href={`/${slugGenerator(location.city)}/${slugGenerator(category.name)}${location.area ? `-in-${slugGenerator(location.area)}` : ''}`} key={category.id}
           className="hover:bg-primary/30 relative group p-4 space-y-1 border-gray-200 border rounded-md">
            <img
              src={category.icon}
              alt={category.name}
              className="size-12"
            />
            <h4 className="text-xl font-semibold">{category.name}</h4>
            <span>{Math.round(Math.random()*10000)} listings</span>
            <Button className="bg-chart-2 hover:bg-chart-2 opacity-0 group-hover:opacity-100 absolute top-4 right-4 rounded-full size-8"><ArrowRight className="size-5"/></Button>
          </Link>
        ))}
      </div>
  );
}