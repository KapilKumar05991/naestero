import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                <div>
                    <div
                        className="flex items-center gap-2 mb-4 cursor-pointer"
                    >
                        <Link href={'/'} className="text-2xl font-semibold">
                            <Image height={100} width={150} alt="naestero_logo" src={"/assets/Logo.png"} />
                        </Link>
                    </div>
                    <p className="text-sm mb-4">
                        India's leading local search engine connecting millions of users with trusted businesses.
                    </p>
                    <div className="flex gap-3">
                        <Link href="#" className="p-0.5 size-6 rounded-xs flex items-center justify-center hover:scale-110 transition-transform" >
                            <Facebook />
                        </Link>
                        <Link href="#" className="p-0.5 size-6  rounded-xs flex items-center justify-center hover:scale-110 transition-transform"  >
                            <Twitter />
                        </Link>
                        <Link href="#" className="p-0.5 size-6 rounded-xs flex items-center justify-center hover:scale-110 transition-transform"  >
                            <Instagram />
                        </Link>
                        <Link href="#" className="p-0.5 size-6 rounded-xs flex items-center justify-center hover:scale-110 transition-transform"  >
                            <Linkedin />
                        </Link>
                    </div>
                </div>

                <div>
                    <h4 className="mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <button
                                className="hover:text-orange-500 transition-colors"
                            >
                                About Us
                            </button>
                        </li>
                        <li>
                            <button
                                className="hover:text-orange-500 transition-colors"
                            >
                                Contact Us
                            </button>
                        </li>
                        <li><Link href="#" className="hover:text-orange-500 transition-colors">Careers</Link></li>
                        <li><Link href="#" className="hover:text-orange-500 transition-colors">Blog</Link></li>
                        <li><Link href="#" className="hover:text-orange-500 transition-colors">Investor Relations</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className=" mb-4">For Business</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <button
                                className="hover:text-orange-500 transition-colors"
                            >
                                Add Your Business
                            </button>
                        </li>
                        <li><Link href="#" className="hover:text-orange-500 transition-colors">Advertise with Us</Link></li>
                        <li><Link href="#" className="hover:text-orange-500 transition-colors">Business Solutions</Link></li>
                        <li><Link href="#" className="hover:text-orange-500 transition-colors">Pricing Plans</Link></li>
                        <li><Link href="#" className="hover:text-orange-500 transition-colors">Success Stories</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-4">Contact Info</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 mt-1" />
                            <span>123 Friends Colony, Kanker Khera, Meerut - 250001</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <span>+91 1800 123 4567</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail className="w-4 h-4 " />
                            <span>support@naestero.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-gray-200 border-t pt-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm">
                        © {currentYear} Naestero. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <Link href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-orange-500 transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-orange-500 transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}