import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { search, city } = await request.json()

    // area/city/country
    const cities = await prisma.city.findMany({
        where: {
            name: {
                startsWith: search,
                mode: "insensitive"
            }
        },
        take: 5
    })

    const areas = await prisma.area.findMany({
        where: {
            name: {
                startsWith: search,
                mode: "insensitive"
            },
            city: {
                name: {
                    contains: city,
                    mode: "insensitive"
                }
            }
        },
        take: 10
    });
    return NextResponse.json({
        results: {
            cities,
            areas
        },
    });
}