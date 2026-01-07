import { Business } from "@/app/generated/prisma/client"
import prisma from "@/lib/prisma"

async function getBusiness(id: string) {
    const business = await prisma.business.findUnique({
        where: {
            id: id,
        },  
        include: {
            location: {
                include: {
                    area: true,
                    city: true,
                    state: true,
                    country: true,
                },
            },
            contact: true,
            businessSocialLinks: true,
            businessFAQ: true,
            businessGallery: true,  
            review: {
                include: {
                    reviewReply: true,
                    user: true, 
                },
            },
            businessWorkingHours: true,
        },
    })

    return business
}

async function getListings(slug: string, city: string) {
    const arr = slug.split("-in-")
    const category = arr[0]
    const area = arr.length > 1 ? arr[1].replaceAll('-', ' ') : ""

    const categoryExist = await prisma.category.findFirst({
        where: {
            name: {
                equals: category,
                mode: "insensitive",
            },
        },
        select: { id: true,name: true },
    })

    let businesses: Business[] = []
    if (categoryExist) {
        console.log("Category found:", categoryExist.name)
        businesses = await prisma.business.findMany({
            where: {
                categoryId: categoryExist.id,
                location: {
                    city: {
                        name: {
                            equals: city,
                            mode: 'insensitive'
                        },
                    },
                    area: {
                        name: {
                            contains: area,
                            mode: 'insensitive'
                        }
                    }
                }
            },
            include: {
                location: {
                    include: {
                        area: true,
                        city: true,
                        state: true,
                        country: true,
                    },
                },
                contact: true,
                businessSocialLinks: true,
                review: {
                    include: {
                        reviewReply: true,
                        user: true,
                    },
                },
                businessWorkingHours: true,
            },
        })
        console.log(businesses)
    } else {
        const keys = slug.split('-').filter(k => k !== 'in')
        console.log(keys)
        businesses = await prisma.business.findMany({
            where: {
                OR: keys.map(key => ({
                    slug: {
                        contains: key,
                        mode: "insensitive"
                    }
                })),
                location: {
                    city: {
                        name: {
                            equals: city,
                            mode: "insensitive",
                        },
                    },
                },
            },
            include: {
                location: {
                    include: {
                        area: true,
                        city: true,
                        state: true,
                        country: true,
                    },
                },
                contact: true,
                businessSocialLinks: true,
                review: {
                    include: {
                        reviewReply: true,
                        user: true,
                    },
                },
                businessWorkingHours: true,
            },
        })
    }


    return businesses
}

export {
    getBusiness,
    getListings
}