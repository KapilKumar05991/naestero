"use client"
import { create } from "zustand"
import axios from "axios"
import { Area, City } from "@/app/generated/prisma/browser"
import { Business, Category } from "@/app/generated/prisma/client"

const api_url = process.env.NEXT_PUBLIC_API_URL
console.log(api_url)

interface SearchState {
    location: {
        search: string
        area: string
        city: string
    }
    locationSuggestions: {
        areas: Area[]
        cities: City[]
    }
    category: {
        slug: string
    }
    categorySuggestions: {
        categories: Category[]
        businesses: Business[]
    }
    showLocationSuggestion: boolean
    showCategorySuggestion: boolean
    setShowLocationSuggestion:(flag: boolean) => void
    setShowCategorySuggestion: (flag: boolean) => void
    getLocationSuggestions: () => void
    getCategorySuggestions: () => void
    setSearch: (str: string) => void
    setSlug: (str: string) => void
    setCity: (str: string) => void
    setArea: (str: string) => void
}

export const useSearchStore = create<SearchState>()((set, get) => ({
    location: {
        search: '',
        area: '',
        city: 'Mumbai'
    },
    locationSuggestions: {
        areas: [],
        cities: []
    },
    category: {
        slug: ''
    },
    categorySuggestions: {
        categories: [],
        businesses: []
    },
    showLocationSuggestion: false,
    showCategorySuggestion: false,
    setShowLocationSuggestion(flag) {
        set({ showLocationSuggestion : flag})
    },
    setShowCategorySuggestion(flag) {
        set({ showCategorySuggestion: flag})
    },
    setSearch(str) {
        const location = get().location
        location.search = str.trim()
        set({ location })
    },
    setSlug(str) {
        const category = get().category
        category.slug = str.trim()
        set({ category })
    },
    setCity(str) {
        const location = get().location
        location.area = ""
        location.city = str
        set({ location, showLocationSuggestion: false })
        get().getLocationSuggestions()
    },
    setArea(str) {
        const location = get().location
        location.area = str
        set({ location, showLocationSuggestion: false })
    },
    getLocationSuggestions: async () => {
        const location = get().location
        try {
            const response = await axios.post(`${api_url}/api/locationSuggestions`,{
                search : location.search,
                city: location.city
            })
            const results = response.data.results
            
            set({ locationSuggestions: {
                areas: results.areas,
                cities: results.cities
            }})
        } catch (e) {
            console.log(e)
        }
    },
    getCategorySuggestions: async () => {
        const location = get().location
        const category = get().category
        try {
            const response = await axios.post(`${api_url}/api/categorySuggestions`,{
                slug : category.slug,
                city: location.city
            })
            const results = response.data.results
            
            set({ categorySuggestions: {
                categories: results.categories,
                businesses: results.businesses
            }})
        } catch (e) {
            console.log(e)
        }
        
    },
}))