import * as React from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search } from "lucide-react"
import { useSearchStore } from "@/store/search-store"

function ItemHeading({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4 rounded-md py-1 px-4">
      <span className="text-xs font-semibold">{text}</span>
    </div>
  )
}

function Item({ text, onClick }: { text: string, onClick: () => void }) {
  return (
    <div onClick={onClick} className="cursor-pointer hover:bg-muted text-sm flex items-center gap-4 rounded-md p-2">
      <Search size={18} />
      <span>{text}</span>
    </div>
  )
}

export function LocationAutocomplete() {
  const { location, setCity, setArea, locationSuggestions } = useSearchStore(state => state)
  const areas = locationSuggestions.areas;
  const cities = locationSuggestions.cities;
  return (
    <div className="absolute rounded-md bg-background top-12 h-72 w-full">
      <ScrollArea className="h-full w-full rounded-md border">
        {(areas.length == 0 && cities.length == 0) &&
          <div className="py-6 px-4 text-center text-sm font-semibold">No Results Found</div>
        }
        <div className="p-1">
          {cities.length > 0 &&
            <>
              <ItemHeading text="Search Cities" />
              {cities.map((city) => (
                <Item key={city.id} onClick={() => { setCity(city.name) }} text={city.name} />
              ))}
            </>
          }
          {areas.length > 0 &&
            <>
              <ItemHeading text="Search Areas" />
              {areas.map((area) => (
                <Item key={area.id} onClick={() => { setArea(area.name) }} text={`${area.name}, ${location.city}`} />
              ))}
            </>
          }
        </div>
      </ScrollArea>
    </div>
  )
}
