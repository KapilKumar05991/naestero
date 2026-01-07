import { PrismaClient, EnquirySource, BannerStatus, Placement, ReviewSource, UserRole, UserStatus, BusinessStatus, ClaimStatus, Platform } from "@/app/generated/prisma/client";
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'
import path from "path";
import fs from 'fs'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({
  adapter,
});

// Helper function to read JSON files
function readJsonFile<T>(filename: string): T[] {
  const filePath = path.join(__dirname, 'mocks', filename);
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(fileContent);
}

async function main() {
  console.log('🌱 Starting database seeding from JSON files...\n');

  // Clear existing data (in reverse order of dependencies)
  console.log('🗑️  Cleaning existing data...');
  await prisma.enquiry.deleteMany();
  await prisma.favourite.deleteMany();
  await prisma.bannerADS.deleteMany();
  await prisma.reviewReply.deleteMany();
  await prisma.review.deleteMany();
  await prisma.businessFAQ.deleteMany();
  await prisma.businessWorkingHour.deleteMany();
  await prisma.businessSocialLink.deleteMany();
  await prisma.businessGallery.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.location.deleteMany();
  await prisma.business.deleteMany();
  await prisma.userSession.deleteMany();
  await prisma.user.deleteMany();
  await prisma.area.deleteMany();
  await prisma.city.deleteMany();
  await prisma.state.deleteMany();
  await prisma.country.deleteMany();
  await prisma.category.deleteMany();
  console.log('✅ Existing data cleaned\n');

  // 1. Seed Countries
  console.log('🌍 Seeding countries...');
  const countriesData = readJsonFile<any>('countries.json');
  for (const country of countriesData) {
    await prisma.country.create({
      data: {
        id: country.id,
        name: country.name,
        isoCode: country.isoCode,
        phoneCode: country.phoneCode,
      },
    });
  }
  console.log(`✅ ${countriesData.length} countries seeded\n`);

  // 2. Seed States
  console.log('📍 Seeding states...');
  const statesData = readJsonFile<any>('states.json');
  for (const state of statesData) {
    await prisma.state.create({
      data: {
        id: state.id,
        name: state.name,
        countryId: state.countryId,
      },
    });
  }
  console.log(`✅ ${statesData.length} states seeded\n`);

  // 3. Seed Cities
  console.log('🏙️  Seeding cities...');
  const citiesData = readJsonFile<any>('cities.json');
  for (const city of citiesData) {
    await prisma.city.create({
      data: {
        id: city.id,
        name: city.name,
        stateId: city.stateId,
        latitude: city.latitude,
        longitude: city.longitude,
      },
    });
  }
  console.log(`✅ ${citiesData.length} cities seeded\n`);

  // 4. Seed Areas
  console.log('📌 Seeding areas...');
  const areasData = readJsonFile<any>('areas.json');
  for (const area of areasData) {
    await prisma.area.create({
      data: {
        id: area.id,
        name: area.name,
        cityId: area.cityId,
        pincode: area.pincode,
        latitude: area.latitude,
        longitude: area.longitude,
      },
    });
  }
  console.log(`✅ ${areasData.length} areas seeded\n`);

  // 5. Seed Categories
  console.log('📂 Seeding categories...');
  const categoriesData = readJsonFile<any>('categories.json');
  for (const category of categoriesData) {
    await prisma.category.create({
      data: {
        id: category.id,
        name: category.name,
        description: category.description,
        status: category.status,
        icon: category.icon,
        backgroundColor: category.backgroundColor,
        parentId: category.parentId,
        level: category.level,
        image: category.image || null,
      },
    });
  }
  console.log(`✅ ${categoriesData.length} categories seeded\n`);

  // 6. Seed Users
  console.log('👤 Seeding users...');
  const usersData = readJsonFile<any>('users.json');
  const hashedPassword = "pxsxxxxxxxx";

  for (const user of usersData) {
    await prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        password: hashedPassword, // Use actual hashed password
        role: user.role,
        status: user.status,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        avatar: user.avatar || null,
      },
    });
  }
  console.log(`✅ ${usersData.length} users seeded\n`);

  // 7. Seed Businesses
  console.log('🏢 Seeding businesses...');
  const businessesData = readJsonFile<any>('businesses.json');
  for (const business of businessesData) {
    await prisma.business.create({
      data: {
        id: business.id,
        name: business.name,
        slug: business.slug,
        shortDescription: business.shortDescription,
        detailedDescription: business.detailedDescription,
        isPremium: business.isPremium,
        verificataionStatus: business.verificataionStatus,
        claimStatus: business.claimStatus,
        claimedBy: business.claimedBy,
        ownerId: business.ownerId,
        categoryId: business.categoryId,
        logo: business.logo || null,
        featuredImage: business.featuredImage || null,
      },
    });
  }
  console.log(`✅ ${businessesData.length} businesses seeded\n`);

  // 8. Seed Locations
  console.log('📍 Seeding locations...');
  const locationsData = readJsonFile<any>('locations.json');
  for (const location of locationsData) {
    await prisma.location.create({
      data: {
        id: location.id,
        businessId: location.businessId,
        address: location.address,
        areaId: location.areaId,
        cityId: location.cityId,
        stateId: location.stateId,
        countryId: location.countryId,
        pincode: location.pincode,
        latitude: location.latitude,
        longitude: location.longitude,
        mapLink: location.mapLink,
      },
    });
  }
  console.log(`✅ ${locationsData.length} locations seeded\n`);

  // 9. Seed Contacts
  console.log('📞 Seeding contacts...');
  const contactsData = readJsonFile<any>('contacts.json');
  for (const contact of contactsData) {
    await prisma.contact.create({
      data: {
        id: contact.id,
        businessId: contact.businessId,
        phone: contact.phone,
        email: contact.email,
        website: contact.website,
        whatsapp: contact.whatsapp,
      },
    });
  }
  console.log(`✅ ${contactsData.length} contacts seeded\n`);

  // 10. Seed Business Gallery
  console.log('🖼️  Seeding business gallery...');
  const galleryData = readJsonFile<any>('business_gallery.json');
  for (const image of galleryData) {
    await prisma.businessGallery.create({
      data: {
        id: image.id,
        businessId: image.businessId,
        imageUrl: image.imageUrl,
        alt: image.alt,
      },
    });
  }
  console.log(`✅ ${galleryData.length} gallery images seeded\n`);

  // 11. Seed Business Working Hours
  console.log('⏰ Seeding business working hours...');
  const workingHoursData = readJsonFile<any>('business_working_hours.json');
  for (const hours of workingHoursData) {
    await prisma.businessWorkingHour.create({
      data: {
        id: hours.id,
        businessId: hours.businessId,
        day: hours.day,
        openTime: new Date(hours.openTime),
        closeTime: new Date(hours.closeTime),
        isClosed: hours.isClosed,
      },
    });
  }
  console.log(`✅ ${workingHoursData.length} working hours seeded\n`);

  // 12. Seed Reviews
  console.log('⭐ Seeding reviews...');
  const reviewsData = readJsonFile<any>('reviews.json');
  for (const review of reviewsData) {
    await prisma.review.create({
      data: {
        id: review.id,
        businessId: review.businessId,
        userId: review.userId,
        rating: review.rating,
        reviewText: review.reviewText,
        reviewSource: review.reviewSource,
      },
    });
  }
  console.log(`✅ ${reviewsData.length} reviews seeded\n`);

  // 13. Seed Business Social Links
  console.log('🔗 Seeding business social links...');
  const socialLinksData = readJsonFile<any>('business_social_links.json');
  for (const link of socialLinksData) {
    await prisma.businessSocialLink.create({
      data: {
        id: link.id,
        businessId: link.businessId,
        platform: link.platform,
        link: link.link,
      },
    });
  }
  console.log(`✅ ${socialLinksData.length} social links seeded\n`);

  console.log('❓ Seeding business FAQs...');
  const faqsData = readJsonFile<any>('business_faqs.json');
  for (const faq of faqsData) {
    await prisma.businessFAQ.create({
      data: {
        id: faq.id,
        businessId: faq.businessId,
        question: faq.question,
        answer: faq.answer,
      },
    });
  }
  console.log(`✅ ${faqsData.length} FAQs seeded\n`);

   // 15. Seed Favourites
  console.log('❤️  Seeding favourites...');
  const favouritesData = readJsonFile<any>('favourites.json');
  for (const fav of favouritesData) {
    await prisma.favourite.create({
      data: {
        id: fav.id,
        userId: fav.userId,
        businessId: fav.businessId,
      },
    });
  }
  console.log(`✅ ${favouritesData.length} favourites seeded\n`);

  // 16. Seed Enquiries
  console.log('✉️  Seeding enquiries...');
  const enquiriesData = readJsonFile<any>('enquiries.json');
  for (const enquiry of enquiriesData) {
    await prisma.enquiry.create({
      data: {
        id: enquiry.id,
        businessId: enquiry.businessId,
        userId: enquiry.userId,
        name: enquiry.name,
        phone: enquiry.phone,
        email: enquiry.email,
        message: enquiry.message,
        source: enquiry.source,
        pageUrl: enquiry.pageUrl,
      },
    });
  }
  console.log(`✅ ${enquiriesData.length} enquiries seeded\n`);

  console.log('✅ Database seeding completed successfully!\n');
  console.log('📊 Summary:');
  console.log(`- Countries: ${countriesData.length}`);
  console.log(`- States: ${statesData.length}`);
  console.log(`- Cities: ${citiesData.length}`);
  console.log(`- Areas: ${areasData.length}`);
  console.log(`- Categories: ${categoriesData.length}`);
  console.log(`- Users: ${usersData.length}`);
  console.log(`- Businesses: ${businessesData.length}`);
  console.log(`- Locations: ${locationsData.length}`);
  console.log(`- Contacts: ${contactsData.length}`);
  console.log(`- Gallery Images: ${galleryData.length}`);
  console.log(`- Working Hours: ${workingHoursData.length}`);
  console.log(`- Reviews: ${reviewsData.length}`);
  console.log(`- Social Links: ${socialLinksData.length}`);
  console.log(`- FAQs: ${faqsData.length}`);
  console.log(`- Favourites: ${favouritesData.length}`);
  console.log(`- Enquiries: ${enquiriesData.length}`);
  console.log('\n🔐 Test Credentials:');
  console.log('Email: admin@nstro.com');
  console.log('Password: pxsxxxxxxxx');
}

main()
  .catch((err) => {
    console.error(err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
