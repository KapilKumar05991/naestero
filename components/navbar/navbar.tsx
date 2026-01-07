import Link from "next/link"
import { Button } from "../ui/button"
import { Bell, Heart, Menu } from "lucide-react"
import AAHindiIcon from "@/public/assets/aa-hindi-icon"
import BellIcon from "@/public/assets/bell-icon"
import ChevronDown from "@/public/assets/chevron-down"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import Image from "next/image"

const Links = [
    {
        title: "About Us",
        url: '/about'
    },
    {
        title: "Leads",
        url: '/leads'
    },
    {
        title: "Advertise",
        url: '/advertise'
    },
    {
        title: "Free Listing",
        url: '/free-listing'
    },
]

function Navbar() {
    return (
        <nav className="bg-black text-gray-200 p-4 sm:px-6 md:px-16 flex justify-between items-center">
            <div className="flex gap-4">
                <button className="lg:hidden"><Menu size={24} /></button>
                <Link href={'/'}>
                <Image height={100} width={150} alt="naestero_logo" src={"/assets/Logo.png"}/>
               </Link>
            </div>
            <div className="flex gap-6 justify-between items-center">
                <div className="hidden lg:flex gap-4">
                    {Links.map((link, index) => (
                        <Link key={index} className={index < Links.length - 1 ? "after:content-['|'] after:ml-2.5" : ""} href={link.url}>{link.title}</Link>
                    ))}
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex gap-1 items-center"><AAHindiIcon /> <ChevronDown /></div>
                    <BellIcon />
                    <Avatar>
                        <AvatarImage src="/avatar.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </nav>
    )
}

export default Navbar