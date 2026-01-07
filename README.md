This is a NSTRO Webiste A Digital Directory to fast find local business.

## Getting Started
Setup Postgres locally using docker
```
docker run --name my-postgres -e POSTGRES_PASSWORD=mysupersecret -p 5432:5432 -d postgres
```
Setup ENV variables
```
DATABASE_URL="postgresql://postgres:mysupersecret@localhost:5432/postgres"
```
Setup Database and start development server

```bash
npm install
npx prisma migrate dev --name init
npx prisma generate
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.
