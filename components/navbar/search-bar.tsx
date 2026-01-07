"use client";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../ui/input-group";
import { LocationAutocomplete } from "../location-autocomplete";
import { useEffect } from "react";
import { CategoryAutocomplete } from "../category-autocomplete";
import useDebounce from "@/hooks/useDebounce";
import { useSearchStore } from "@/store/search-store";
import { useParams, useRouter } from "next/navigation";
import slugGenerator from "@/utils/slug-generator";
import { useTheme } from "next-themes";


function SearchBar() {
    const params = useParams<{
        city: string,
        slug: string,
        id: string
    }>();

    const {
        showLocationSuggestion,
        setShowLocationSuggestion,
        showCategorySuggestion,
        setShowCategorySuggestion,
        setCity,
        setSlug,
        location,
        category,
        setSearch,
        getLocationSuggestions,
        getCategorySuggestions
    } = useSearchStore(state => state)

    const router = useRouter()
    const searchValue = useDebounce(location.search, 300)
    const categoryValue = useDebounce(category.slug, 400)

    useEffect(() => {
        const city = params.city;
        const slug = params.slug;

        if (city) { setCity(city.trim().replaceAll("-", ' ')) }
        if (slug) { setSlug(slug.trim().replaceAll('-', ' ')) }
    }, [])

    useEffect(() => {
        getLocationSuggestions()
    }, [searchValue])

    useEffect(() => {
        getCategorySuggestions()
    }, [categoryValue])

    function onBlurLocation() {
        setTimeout(() => {
            setShowLocationSuggestion(false)
        }, 250)
    }
    function onBlurCategory() {
        setTimeout(() => {
            setShowCategorySuggestion(false)
        }, 250)
    }

    function handleSearch() {
        const citySlug = slugGenerator(location.city)
        const searchSlug = slugGenerator(category.slug)
        let url = `/${citySlug}/${searchSlug}`;
        if (location.area) {
            url = url.concat('-in-' + slugGenerator(location.area))
        }
        router.push(url)
    }

    return (
        <div className="w-full group border bg-white border-gray-200 rounded-full max-w-4xl mx-auto flex flex-wrap md:flex-nowrap">
            <div className="relative w-full md:w-1/2">
                <InputGroup className="h-12 hover:bg-gray-50 hover:border border-white shadow-none hover:border-gray-200 rounded-full">
                    <InputGroupInput
                        id="location"
                        name="location"
                        style={{ fontSize: 16 }}
                        value={location.search}
                        className="cursor-pointer"
                        onChange={(e) => { setSearch(e.target.value) }}
                        onFocus={() => { setShowLocationSuggestion(true) }}
                        onBlur={onBlurLocation}
                        placeholder={`${location.area ? location.area + ',' : ""} ${location.city}`}
                    />
                    <InputGroupAddon>
                        <img className="size-5" src="/assets/location.svg" alt="location_icon" />
                    </InputGroupAddon>
                </InputGroup>
                {showLocationSuggestion && <LocationAutocomplete />}
            </div>
            <div className="my-2 border group-hover:border-hidden delay-200 border-gray-200 transition-all"></div>
            <div className="relative w-full">
                <InputGroup className="h-12 hover:bg-gray-50 hover:borde border-white shadow-none hover:border-gray-200 rounded-full">
                    <InputGroupInput
                        id="service"
                        name="service"
                        value={category.slug}
                        style={{ fontSize: 16 }}
                        className="text-lg h-12 cursor-pointer"
                        placeholder="Search for services"
                        onChange={(e) => { setSlug(e.target.value) }}
                        onFocus={() => { setShowCategorySuggestion(true) }}
                        onBlur={onBlurCategory}
                    />
                    <InputGroupAddon>
                        <img className="size-5" src="/assets/search.svg" alt="search_icon" />
                    </InputGroupAddon>
                    <InputGroupButton
                        variant="default"
                        className="rounded-full size-10 mr-1 cursor-pointer"
                        onClick={handleSearch}
                    >
                        <img className="size-6" src="/assets/search-white.svg" alt="search_icon" />
                        <span className="sr-only">Search</span>
                    </InputGroupButton>
                </InputGroup>
                {showCategorySuggestion && <CategoryAutocomplete />}
            </div>
        </div>
    );
}

export default SearchBar;