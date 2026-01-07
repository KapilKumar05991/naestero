import * as React from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { BriefcaseBusiness, TrendingUp } from "lucide-react"
import { useSearchStore } from "@/store/search-store"
import { useRouter } from "next/navigation"
import slugGenerator from "@/utils/slug-generator"
import { Business, Category } from "@/app/generated/prisma/client"


function ItemHeading({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4 rounded-md py-1 px-4">
      <span className="text-xs font-semibold">{text}</span>
    </div>
  )
}

function Item({ text, onClick, type, addres }: { text: string, onClick: () => void, type: "business" | "category", addres?: string }) {
  return (
    <div onClick={onClick} className="cursor-pointer hover:bg-muted text-sm  rounded-md p-2">
      <div className="flex items-center gap-4">
        {type === "business" ?
          <BriefcaseBusiness size={18} />
          : <TrendingUp size={18} />
        }
        <span>{text}</span>
      </div>
      {addres &&
        <p className="text-xs ml-9">{addres}</p>
      }
    </div>
  )
}

export function CategoryAutocomplete() {
  const router = useRouter()
  const {
    location,
    setSlug,
    categorySuggestions
  } = useSearchStore(state => state)

  const categories = categorySuggestions.categories
  const businesses = categorySuggestions.businesses

  function handleClickCategory(category: Category) {
    setSlug(category.name);
    const citySlug = slugGenerator(location.city)
    const searchSlug = slugGenerator(category.name)
    let url = `/${citySlug}/${searchSlug}`;
    if (location.area) {
      url = url.concat('-in-' + slugGenerator(location.area))
    }
    router.push(url)
  }

  function handleClickBusiness(business: Business) {
    setSlug(business.slug);
    const citySlug = slugGenerator(location.city)
    const searchSlug = business.slug
    const url = `/${citySlug}/${searchSlug}`;
    if (location.area) {
      url.concat('-in-' + slugGenerator(location.area))
    }
    router.push(url)
  }
  return (
    <div className="absolute rounded-md bg-background top-12 h-72 w-full">
      <ScrollArea className="h-full w-full rounded-md border">
        <div className="p-1">
          {(categories.length == 0 && businesses.length == 0) &&
            <div className="py-6 px-4 text-center text-sm font-semibold">No Results Found</div>
          }
          {categories.length > 0 &&
            <>
              <ItemHeading text="Search Categories" />
              {categories.map((category) => (
                <Item key={category.id} type="category" onClick={() => handleClickCategory(category)} text={category.name} />
              ))}
            </>
          }
          {businesses.length > 0 &&
            <>
              <ItemHeading text="Search Businesses" />
              {businesses.map((business) => (
                <Item key={business.id} addres={location.city} type="business" onClick={() => {handleClickBusiness(business)}} text={business.name} />
              ))}
            </>
          }

        </div>
      </ScrollArea>
    </div>
  )
}