import { PrismaClient, UserRole, UserTier, UserStatus, ServiceCategory, QuestionType, ExportMethod } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// Sync Comment to trigger IDE type refresh after schema updates

async function main() {
    console.log('🌱 Starting database seed...');

    const userPasswordHash = await bcrypt.hash('TradeFlow123!', 10);
    const adminPasswordHash = await bcrypt.hash('TradeFlow123!', 10);

    // ============== ADMIN USER ==============
    const admin = await prisma.user.upsert({
        where: { email: 'admin@tradeflow.ng' },
        update: { passwordHash: adminPasswordHash },
        create: {
            email: 'admin@tradeflow.ng',
            passwordHash: adminPasswordHash,
            firstName: 'TradeFlow',
            lastName: 'Admin',
            role: UserRole.ADMIN,
            tier: UserTier.PREMIUM,
            status: UserStatus.ACTIVE,
        },
    });
    console.log('✅ Admin user created:', admin.email);

    // ============== REGULAR USER ==============
    const regularUser = await prisma.user.upsert({
        where: { email: 'user@tradeflow.ng' },
        update: { passwordHash: userPasswordHash },
        create: {
            email: 'user@tradeflow.ng',
            passwordHash: userPasswordHash,
            firstName: 'John',
            lastName: 'Exporter',
            role: UserRole.USER,
            status: UserStatus.ACTIVE,
            tier: UserTier.BASIC,
        },
    });
    console.log('✅ Regular user created:', regularUser.email);

    // ============== PRODUCT CATEGORIES ==============
    const categories = [
        { name: 'Agricultural Products', description: 'Farm produce and agricultural commodities', iconName: 'leaf' },
        { name: 'Manufacturing', description: 'Manufactured goods and industrial products', iconName: 'factory' },
        { name: 'Textiles & Fashion', description: 'Clothing, fabrics, and fashion items', iconName: 'shirt' },
        { name: 'Automotive', description: 'Cars, spare parts, and vehicle accessories', iconName: 'car' },
        { name: 'Electronics', description: 'Computers, phones, and solar components', iconName: 'cpu' },
        { name: 'Machinery', description: 'Industrial machines and heavy equipment', iconName: 'hard-hat' },
        { name: 'Food & Beverages', description: 'Processed food and beverage products', iconName: 'utensils' },
        { name: 'Beauty & Cosmetics', description: 'Personal care and cosmetic products', iconName: 'sparkles' },
    ];

    for (const cat of categories) {
        await prisma.productCategory.upsert({
            where: { name: cat.name },
            update: {},
            create: cat,
        });
    }
    console.log('✅ Product categories created');

    // ============== PRODUCTS ==============
    const agriCategory = await prisma.productCategory.findUnique({ where: { name: 'Agricultural Products' } });
    const textileCategory = await prisma.productCategory.findUnique({ where: { name: 'Textiles & Fashion' } });
    const beautyCategory = await prisma.productCategory.findUnique({ where: { name: 'Beauty & Cosmetics' } });
    const autoCategory = await prisma.productCategory.findUnique({ where: { name: 'Automotive' } });
    const electronicsCategory = await prisma.productCategory.findUnique({ where: { name: 'Electronics' } });
    const machineryCategory = await prisma.productCategory.findUnique({ where: { name: 'Machinery' } });

    const products = [
        { name: 'Cocoa Beans', hsCode: '1801.00.00', categoryId: agriCategory!.id, description: 'Raw cocoa beans for export' },
        { name: 'Cashew Nuts', hsCode: '0801.31.00', categoryId: agriCategory!.id, description: 'Raw or processed cashew nuts' },
        { name: 'Shea Butter', hsCode: '1515.90.00', categoryId: beautyCategory!.id, description: 'Unrefined or refined shea butter' },
        { name: 'Brake Pads (Toyota/Honda)', hsCode: '8708.30.00', categoryId: autoCategory!.id, description: 'High-quality brake pads for Japanese cars' },
        { name: 'Engine Spare Parts', hsCode: '8409.91.00', categoryId: autoCategory!.id, description: 'Pistons, rings, and valves for automotive engines' },
        { name: 'Solar Panels (400W)', hsCode: '8541.43.00', categoryId: electronicsCategory!.id, description: 'Monocrystalline solar panels for energy' },
        { name: 'Industrial Lathe Machine', hsCode: '8458.11.00', categoryId: machineryCategory!.id, description: 'Heavy-duty CNC lathe for manufacturing' },
        { name: 'Cotton Fabrics', hsCode: '5208.11.00', categoryId: textileCategory!.id, description: 'Premium cotton for garment production' },
        { name: 'Sesame Seeds', hsCode: '1207.40.00', categoryId: agriCategory!.id, description: 'Sesame seeds for oil or food' },
        { name: 'Ginger', hsCode: '0910.11.00', categoryId: agriCategory!.id, description: 'Fresh or dried ginger' },
    ];

    for (const product of products) {
        const existing = await prisma.product.findFirst({ where: { name: product.name } });
        if (!existing) {
            await prisma.product.create({ data: product });
        }
    }
    console.log('✅ Products created');

    // ============== COUNTRIES ==============
    const countries = [
        { name: 'United States', code: 'US', region: 'North America', hasTradeAgreement: false },
        { name: 'United Kingdom', code: 'GB', region: 'Europe', hasTradeAgreement: false },
        { name: 'Germany', code: 'DE', region: 'Europe', hasTradeAgreement: false },
        { name: 'France', code: 'FR', region: 'Europe', hasTradeAgreement: false },
        { name: 'Netherlands', code: 'NL', region: 'Europe', hasTradeAgreement: false },
        { name: 'China', code: 'CN', region: 'Asia', hasTradeAgreement: false },
        { name: 'India', code: 'IN', region: 'Asia', hasTradeAgreement: false },
        { name: 'Ghana', code: 'GH', region: 'West Africa', hasTradeAgreement: true, agreementDetails: 'ECOWAS, AfCFTA' },
        { name: 'South Africa', code: 'ZA', region: 'Southern Africa', hasTradeAgreement: true, agreementDetails: 'AfCFTA' },
        { name: 'Kenya', code: 'KE', region: 'East Africa', hasTradeAgreement: true, agreementDetails: 'AfCFTA' },
        { name: 'United Arab Emirates', code: 'AE', region: 'Middle East', hasTradeAgreement: false },
        { name: 'Canada', code: 'CA', region: 'North America', hasTradeAgreement: false },
    ];

    for (const country of countries) {
        await prisma.country.upsert({
            where: { code: country.code },
            update: {},
            create: country,
        });
    }
    console.log('✅ Countries created');

    // ============== NIGERIAN AGENCIES ==============
    const agencies = [
        {
            name: 'NEPC',
            fullName: 'Nigerian Export Promotion Council',
            description: 'Government agency for export promotion and registration',
            website: 'https://nepc.gov.ng',
        },
        {
            name: 'NCS',
            fullName: 'Nigeria Customs Service',
            description: 'Customs clearance and border control',
            website: 'https://customs.gov.ng',
        },
        {
            name: 'NAFDAC',
            fullName: 'National Agency for Food and Drug Administration and Control',
            description: 'Food, drug, and cosmetics regulation',
            website: 'https://nafdac.gov.ng',
        },
        {
            name: 'SON',
            fullName: 'Standards Organisation of Nigeria',
            description: 'Product quality and standards certification',
            website: 'https://son.gov.ng',
        },
        {
            name: 'NAQS',
            fullName: 'Nigeria Agricultural Quarantine Service',
            description: 'Agricultural products inspection and quarantine',
            website: 'https://naqs.gov.ng',
        },
        {
            name: 'FMARD',
            fullName: 'Federal Ministry of Agriculture and Rural Development',
            description: 'Agricultural export permits and certifications',
            website: 'https://fmard.gov.ng',
        },
    ];

    for (const agency of agencies) {
        await prisma.nigerianAgency.upsert({
            where: { name: agency.name },
            update: {},
            create: agency,
        });
    }
    console.log('✅ Nigerian agencies created');

    // ============== REQUIRED DOCUMENTS ==============
    const documents = [
        { name: 'NEPC Registration Certificate', issuingBody: 'NEPC', avgCostNGN: 55000, avgDays: 14 },
        { name: 'Certificate of Origin', issuingBody: 'NACCIMA/State Chambers', avgCostNGN: 15000, avgDays: 3 },
        { name: 'Phytosanitary Certificate', issuingBody: 'NAQS', avgCostNGN: 25000, avgDays: 5 },
        { name: 'Quality Inspection Report', issuingBody: 'SON / Approved Labs', avgCostNGN: 50000, avgDays: 7 },
        { name: 'NXP Form (e-Form)', issuingBody: 'CBN / Commercial Banks', avgCostNGN: 5000, avgDays: 1 },
        { name: 'Commercial Invoice', issuingBody: 'Exporter', avgCostNGN: 0, avgDays: 1 },
        { name: 'Packing List', issuingBody: 'Exporter', avgCostNGN: 0, avgDays: 1 },
        { name: 'Bill of Lading', issuingBody: 'Shipping Line', avgCostNGN: 75000, avgDays: 2 },
        { name: 'Airway Bill', issuingBody: 'Airline/Freight Forwarder', avgCostNGN: 25000, avgDays: 1 },
        { name: 'NAFDAC Export Permit', issuingBody: 'NAFDAC', avgCostNGN: 100000, avgDays: 14 },
        { name: 'Product Registration Certificate', issuingBody: 'NAFDAC', avgCostNGN: 200000, avgDays: 30 },
    ];

    for (const doc of documents) {
        await prisma.requiredDocument.upsert({
            where: { name: doc.name },
            update: {},
            create: doc,
        });
    }
    console.log('✅ Required documents created');

    // ============== NIGERIAN PORTS ==============
    const ports = [
        { name: 'Apapa Port', code: 'NGAPP', city: 'Lagos', portType: 'Sea', avgClearingDays: 14, riskLevel: 'MEDIUM' },
        { name: 'Tin Can Island Port', code: 'NGTCI', city: 'Lagos', portType: 'Sea', avgClearingDays: 12, riskLevel: 'MEDIUM' },
        { name: 'Onne Port', code: 'NGONN', city: 'Port Harcourt', portType: 'Sea', avgClearingDays: 10, riskLevel: 'LOW' },
        { name: 'Calabar Port', code: 'NGCAL', city: 'Calabar', portType: 'Sea', avgClearingDays: 8, riskLevel: 'LOW' },
        { name: 'Murtala Muhammed Airport', code: 'NGLOS', city: 'Lagos', portType: 'Air', avgClearingDays: 5, riskLevel: 'LOW' },
        { name: 'Nnamdi Azikiwe Airport', code: 'NGABV', city: 'Abuja', portType: 'Air', avgClearingDays: 4, riskLevel: 'LOW' },
        { name: 'Seme Border', code: 'NGSEM', city: 'Badagry', portType: 'Land', avgClearingDays: 3, riskLevel: 'HIGH' },
    ];

    for (const port of ports) {
        await prisma.nigerianPort.upsert({
            where: { code: port.code },
            update: {},
            create: port,
        });
    }
    console.log('✅ Nigerian ports created');

    // ============== READINESS QUESTIONS ==============
    const questions = [
        {
            question: 'Do you have consistent production capacity to fulfill export orders?',
            category: 'Supply Capacity',
            weight: 3,
            questionType: QuestionType.YES_NO,
            order: 1,
            helpText: 'Consider if you can produce the same quality and quantity consistently over time.',
        },
        {
            question: 'Is your product properly packaged for international shipping?',
            category: 'Packaging',
            weight: 2.5,
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: JSON.stringify([
                { value: 'READY', label: 'Yes, export-grade packaging' },
                { value: 'PARTIAL', label: 'Partially ready' },
                { value: 'IMPROVE', label: 'Needs improvement' },
                { value: 'NONE', label: 'Not packaged yet' }
            ]),
            order: 2,
        },
        {
            question: 'Do you have any quality certifications for your product?',
            category: 'Certification',
            weight: 2,
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: JSON.stringify([
                { value: 'ISO', label: 'ISO certified' },
                { value: 'NAFDAC', label: 'NAFDAC registered' },
                { value: 'SON', label: 'SON certified' },
                { value: 'MULTIPLE', label: 'Multiple certifications' },
                { value: 'NONE', label: 'No certification' }
            ]),
            order: 3,
        },
        {
            question: 'What is the shelf life of your product?',
            category: 'Product Quality',
            weight: 1.5,
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: JSON.stringify([
                { value: 'GT12', label: 'Over 12 months' },
                { value: '6-12', label: '6-12 months' },
                { value: '3-6', label: '3-6 months' },
                { value: 'LT3', label: 'Less than 3 months' },
                { value: 'NA', label: 'Not applicable' }
            ]),
            order: 4,
        },
        {
            question: 'Are you registered with NEPC as an exporter?',
            category: 'Compliance',
            weight: 3,
            questionType: QuestionType.YES_NO,
            order: 5,
        },
        {
            question: 'Do you have proper documentation for your product (test reports, origin certificates)?',
            category: 'Documentation',
            weight: 2.5,
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: JSON.stringify([
                { value: 'ALL', label: 'All documents ready' },
                { value: 'MOST', label: 'Most documents ready' },
                { value: 'SOME', label: 'Some documents' },
                { value: 'NONE', label: 'No documents yet' }
            ]),
            order: 6,
        },
        {
            question: 'Have you identified potential buyers or markets?',
            category: 'Market Research',
            weight: 2,
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: JSON.stringify([
                { value: 'CONFIRMED', label: 'Confirmed buyer' },
                { value: 'POTENTIAL', label: 'Potential buyers identified' },
                { value: 'RESEARCHED', label: 'Market research done' },
                { value: 'NONE', label: 'No market research' }
            ]),
            order: 7,
        },
        {
            question: 'Do you have experience with international transactions?',
            category: 'Experience',
            weight: 1.5,
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: JSON.stringify([
                { value: 'REGULAR', label: 'Regular exporter' },
                { value: 'PREVIOUS', label: 'Exported before' },
                { value: 'FIRST', label: 'First-time exporter' }
            ]),
            order: 8,
        },
        {
            question: 'Do you have a bank account that can receive foreign currency?',
            category: 'Financial',
            weight: 2,
            questionType: QuestionType.YES_NO,
            order: 9,
        },
        {
            question: 'Rate your understanding of export pricing and Incoterms',
            category: 'Knowledge',
            weight: 1.5,
            questionType: QuestionType.SCALE,
            options: JSON.stringify({ min: 1, max: 5, labels: ['Beginner', 'Basic', 'Moderate', 'Good', 'Expert'] }),
            order: 10,
        },
    ];

    for (const q of questions) {
        const existing = await prisma.readinessQuestion.findFirst({ where: { question: q.question } });
        if (!existing) {
            await prisma.readinessQuestion.create({ data: q as any });
        }
    }
    console.log('✅ Readiness questions created');

    // ============== SUBSCRIPTION PLANS ==============
    const plans = [
        {
            name: 'Free Plan',
            tier: UserTier.FREE,
            priceNGN: 0,
            durationDays: 0, // Unlimited
            features: JSON.stringify([
                'Export Readiness Check (2/month)',
                'View Marketplace Listings',
                'Basic Dashboard Access',
            ]),
        },
        {
            name: 'Basic Plan',
            tier: UserTier.BASIC,
            priceNGN: 5000,
            durationDays: 30,
            features: JSON.stringify([
                'Unlimited Readiness Checks',
                'Export Process Guide',
                'PDF Downloads',
                'Export Project Dashboard (3 active)',
                'Full Marketplace Access',
                'Email Support',
            ]),
        },
        {
            name: 'Premium Plan',
            tier: UserTier.PREMIUM,
            priceNGN: 20000,
            durationDays: 30,
            features: JSON.stringify([
                'Everything in Basic',
                'Unlimited Export Projects',
                'Import Cost Predictor',
                'Credit & Trust Module',
                'Priority Support',
                'Dedicated Account Manager',
            ]),
        },
    ];

    for (const plan of plans) {
        await prisma.subscriptionPlan.upsert({
            where: { name: plan.name },
            update: {},
            create: plan,
        });
    }
    console.log('✅ Subscription plans created');

    // ============== MARKETPLACE PROVIDERS ==============
    const providerPasswordHash = await bcrypt.hash('TradeFlow123!', 10);

    const providersData = [
        {
            email: 'logistics@tradeflow.ng',
            businessName: 'Lagos Logistics Hub',
            category: ServiceCategory.LOGISTICS,
            description: 'Specialized in multi-modal transport and customs clearing at Apapa and Onne ports.',
            services: 'Sea Freight, Air Freight, Customs Clearing, Warehousing',
            city: 'Lagos',
            state: 'Lagos',
            averageRating: 4.8,
            totalReviews: 24
        },
        {
            email: 'inspection@tradeflow.ng',
            businessName: 'Standards Inspection Nigeria',
            category: ServiceCategory.STANDARDIZATION,
            description: 'Verified SON and NAFDAC inspection agents for product quality assurance.',
            services: 'Quality Audit, Lab Testing, Certification Assistance',
            city: 'Abuja',
            state: 'FCT',
            averageRating: 4.9,
            totalReviews: 12
        },
        {
            email: 'jdm@tradeflow.ng',
            businessName: 'JDM Global Parts (Japan)',
            category: ServiceCategory.AUTOMOTIVE,
            description: 'Leading Japanese exporter of genuine Toyota and Honda spare parts directly to Nigeria.',
            services: 'Oem Parts, Engine Components, Bulk Supply',
            city: 'Nagoya',
            state: 'Aichi',
            averageRating: 5.0,
            totalReviews: 45,
            isFeatured: true
        },
        {
            email: 'shenzhen@tradeflow.ng',
            businessName: 'Shenzhen Solar Tech',
            category: ServiceCategory.ELECTRONICS,
            description: 'Premium manufacturer of high-efficiency solar panels and energy storage solutions.',
            services: 'Solar Inverters, Panels, Lithium Batteries',
            city: 'Shenzhen',
            state: 'Guangdong',
            averageRating: 4.7,
            totalReviews: 31
        }
    ];

    for (const p of providersData) {
        const user = await prisma.user.upsert({
            where: { email: p.email },
            update: {},
            create: {
                email: p.email,
                passwordHash: providerPasswordHash,
                firstName: p.businessName.split(' ')[0],
                lastName: 'Provider',
                role: UserRole.SERVICE_PROVIDER,
                status: UserStatus.ACTIVE,
                tier: UserTier.BASIC,
            }
        });

        const existing = await prisma.serviceProvider.findUnique({ where: { userId: user.id } });
        if (!existing) {
            await prisma.serviceProvider.create({
                data: {
                    userId: user.id,
                    businessName: p.businessName,
                    category: p.category,
                    description: p.description,
                    services: p.services,
                    status: 'APPROVED' as any,
                    isVerified: true,
                    city: p.city,
                    state: p.state,
                    averageRating: p.averageRating,
                    totalReviews: p.totalReviews,
                    isFeatured: p.isFeatured || false,
                }
            });
        }
    }
    console.log('✅ Marketplace providers created');

    // ============== TRADE LISTINGS ==============
    const premiumUser = await prisma.user.findFirst({
        where: { tier: UserTier.PREMIUM }
    });

    if (premiumUser) {
        await prisma.tradeListing.createMany({
            data: [
                {
                    userId: premiumUser.id,
                    title: 'Supply of 500 MT Raw Cashew Nuts',
                    description: 'Looking for reliable suppliers for high-grade raw cashew nuts (KOR 48+). 2026 harvest.',
                    type: 'BUY',
                    category: ServiceCategory.AGRICULTURAL_PRODUCTS,
                    price: 1200000,
                    quantity: '500 Metric Tons',
                    location: 'Ogbomosho, Oyo State',
                },
                {
                    userId: premiumUser.id,
                    title: 'Industrial Grade Solar Inverters (5kW)',
                    description: 'Bulk sale of high-efficiency hybrid inverters. Suitable for industrial and residential use.',
                    type: 'SELL',
                    category: ServiceCategory.ELECTRONICS,
                    price: 450000,
                    quantity: '50 Units',
                    location: 'Ikeja, Lagos',
                },
                {
                    userId: premiumUser.id,
                    title: 'Direct Hire: Clearing Agent for Onne Port',
                    description: 'Need a licensed agent for urgent clearing of a 40ft container containing machinery parts.',
                    type: 'IMPORT',
                    category: ServiceCategory.CLEARING_AGENT,
                    location: 'Onne Port, Harcourt',
                }
            ]
        });
        console.log('✅ Trade listings created');
    }

    // ============== READINESS SCORE CONFIG ==============
    const existingConfig = await prisma.readinessScoreConfig.findFirst({ where: { isActive: true } });
    if (!existingConfig) {
        await prisma.readinessScoreConfig.create({
            data: {
                readyThreshold: 80,
                almostReadyThreshold: 50,
                isActive: true,
            },
        });
    }
    console.log('✅ Readiness score config checked');

    console.log('🎉 Database seed completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
