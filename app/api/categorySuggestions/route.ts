import { Business } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { slug, city } = await request.json()

    // slug/category
    const categories = await prisma.category.findMany({
        where: {
            name: {
                startsWith: slug,
                mode: "insensitive"
            },
        },
        select: {
            id: true,
            name: true,
        },
        take: 10
    })

    if (!slug) {
        return NextResponse.json({
            results: {
                categories,
                businesses: []
            },
        });
    }

    const businesses = await prisma.business.findMany({
        where: {
            slug: {
                startsWith: slug,
                mode: "insensitive"
            },
            location: {
                city: {
                    name: {
                        equals: city,
                        mode: "insensitive"
                    }
                }
            }
        },
        take: 4
    });

    return NextResponse.json({
        results: {
            categories,
            businesses
        },
    });
}