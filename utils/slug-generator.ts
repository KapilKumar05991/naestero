function slugGenerator(... args: string[]) {
    const slug = args.join('-')
    return slug.replaceAll(' ','-')
}

export default slugGenerator