import { 
  MarketIntelligenceRecord, 
  PainPoint, 
  CustomerPersona, 
  BusinessDiagnosisItem, 
  BusinessOffer, 
  MarketingAsset, 
  CRMLead, 
  LostOpportunity, 
  RetentionRecord, 
  ActionPlan 
} from '../types';

export const NIGERIAN_STATES: { [state: string]: string[] } = {
  "Lagos": ["Ikeja", "Lagos Island", "Lagos Mainland", "Eti-Osa", "Alimosho", "Ikorodu", "Surulere", "Yaba", "Lekki", "Victoria Island"],
  "FCT Abuja": ["Abuja Municipal (AMAC)", "Bwari", "Gwagwalada", "Kuje", "Kwali", "Abaji"],
  "Rivers": ["Port Harcourt", "Obio/Akpor", "Ikwerre", "Eleme", "Okrika", "Bonny", "Degema"],
  "Oyo": ["Ibadan North", "Ibadan South-West", "Ogbomoso North", "Oyo West", "Ibarapa East", "Iseyin"],
  "Kano": ["Kano Municipal", "Fagge", "Dala", "Nassarawa", "Gwale", "Kumbotso", "Tarauni"],
  "Anambra": ["Onitsha North", "Onitsha South", "Awka South", "Nnewi North", "Idemili North", "Aguata"],
  "Edo": ["Benin City (Oredo)", "Ikpoba Okha", "Egor", "Esan Central", "Owan West", "Auchi"],
  "Delta": ["Warri South", "Effurun (Uvwie)", "Asaba (Oshimili South)", "Sapele", "Ughelli North", "Delta Central"],
  "Kaduna": ["Kaduna North", "Kaduna South", "Zaria", "Sabon Gari", "Chikun", "Kajuru"],
  "Ogun": ["Abeokuta South", "Abeokuta North", "Ado-Odo/Ota", "Ijebu Ode", "Sagamu", "Ifo"],
  "Enugu": ["Enugu North", "Enugu South", "Enugu East", "Nsukka", "Awgu", "Udi"],
  "Kwara": ["Ilorin West", "Ilorin East", "Ilorin South", "Asa", "Offa", "Ekiti"],
  "Plateau": ["Jos North", "Jos South", "Barkin Ladi", "Mangu", "Pankshin"],
  "Ondo": ["Akure South", "Akure North", "Ondo West", "Owo", "Ikare (Akoko)", "Okitipupa"],
  "Osun": ["Osogbo", "Ilesa East", "Ife Central", "Ede North", "Ejigbo", "Iwo"],
  "Ekiti": ["Ado-Ekiti", "Ikole", "Oye", "Ido-Osi", "Efon", "Emure"],
  "Abia": ["Aba South", "Aba North", "Umuahia North", "Umuahia South", "Obi Ngwa", "Arochukwu"],
  "Imo": ["Owerri Municipal", "Owerri North", "Owerri West", "Orlu", "Okigwe", "Oguta"],
  "Akwa Ibom": ["Uyo", "Eket", "Ikot Ekpene", "Oron", "Abak", "Ikono"],
  "Cross River": ["Calabar Municipal", "Calabar South", "Akpabuyo", "Ikom", "Ogoja", "Obudu"],
  "Bayelsa": ["Yenagoa", "Brass", "Southern Ijaw", "Ogbia", "Nembe"],
  "Borno": ["Maiduguri", "Jere", "Biu", "Borno Central"],
  "Katsina": ["Katsina", "Daura", "Funtua", "Kankia", "Malumfashi"],
  "Kogi": ["Lokoja", "Okene", "Kabba/Bunu", "Idah", "Ajaokuta"],
  "Niger": ["Minna", "Suleja", "Bida", "Kontagora", "New Bussa"],
  "Sokoto": ["Sokoto South", "Sokoto North", "Wammako", "Bodinga"],
  "Zamfara": ["Gusau", "Talata Mafara", "Kaura Namoda", "Bakura"],
  "Kebbi": ["Birnin Kebbi", "Argungu", "Yauri", "Zuru"],
  "Jigawa": ["Dutse", "Hadejia", "Jigawa Central", "Kazaure", "Ringim"],
  "Bauchi": ["Bauchi", "Azare", "Misau", "Katagum", "Jama'are"],
  "Gombe": ["Gombe", "Kaltungo", "Bajoga", "Billiri", "Dukku"],
  "Yobe": ["Damaturu", "Potiskum", "Gashua", "Nguru", "Geidam"],
  "Adamawa": ["Yola North", "Yola South", "Mubi North", "Numan", "Girei"],
  "Taraba": ["Jalingo", "Wukari", "Bali", "Sardauna", "Zing"],
  "Ebonyi": ["Abakaliki", "Afikpo North", "Ezza North", "Ikwo", "Ohaozara"]
};

export const BUSINESS_CATEGORIES: { [category: string]: string[] } = {
  "Fashion and Clothing": ["Ready-to-wear", "Bespoke Tailoring", "Children's Wear", "Ankara & Traditional Styles", "Uniforms & Corporate Branding"],
  "Event Planning and Decoration": ["Full Wedding Planning", "Corporate Events", "Birthday & Anniversary Parties", "Hall Decoration & Lighting", "Rental Services (Chairs/Tents)"],
  "Catering and Food Services": ["Outdoor Catering", "Restaurant & Buka", "Fast Food & Snacks", "Specialty Bakery & Pastries", "Meal Prep & Delivery Services"],
  "Retail and Wholesale Supermarket": ["Provision Store", "Supermarket", "Boutique & Footwear", "Electronics & Gadgets", "Building Materials"],
  "Beauty, Hair & Barbershops": ["Unisex Hair Salon", "Barbershop", "Spa & Skincare", "Makeup Studio & Gele Tying", "Nail Bar & Lashes"],
  "Real Estate and Property": ["Property Letting & Sales", "Shortlet Apartments", "Facility Management", "Property Development", "Land Documentation Consultancy"],
  "Transportation and Logistics": ["Dispatch & Courier Services", "Interstate Haulage", "Ride-Hailing & Car Hire", "Bus Fleet Operations"],
  "Printing and Branding": ["Large Format Printing", "Corporate Souvenirs", "T-shirt Branding & Printing", "Signage & Billboard Production"],
  "Education and Schools": ["Private Nursery & Primary", "Secondary School", "After-School Tutoring", "ICT & Coding Training Centre", "Exam Prep (JAMB/WAEC)"],
  "Professional Services": ["Legal & CAC Registration", "Accounting & Tax Consulting", "Digital Marketing Agency", "Web & App Development", "Business Consultancy"],
  "Agriculture and Agribusiness": ["Poultry Farming", "Catfish Farming", "Crop Production & Processing", "Agro-Chemical Retail", "Cold Room Storage"],
  "Hospitality and Tourism": ["Hotel & Guest House", "Lounge & Bar", "Short-stay Lodging", "Event Centre Rental"]
};

export const INITIAL_MARKET_INTELLIGENCE: MarketIntelligenceRecord[] = [
  {
    id: "mi-1",
    state: "Lagos",
    lga: "Ikeja",
    city: "Computer Village / Ikeja",
    category: "Retail and Wholesale Supermarket",
    subcategory: "Electronics & Gadgets",
    operationalChallenges: ["High cost of diesel and backup generator maintenance", "Erratic public power supply (PHED/Ikeja Electric)", "Multiple levies by local councils (Agbero/Lagos State Signage Agency)"],
    customerAcquisitionIssues: ["High competition from online stores and Jumia/Konga", "Customer price sensitivity due to inflation", "Lack of trust from walk-in customers regarding product originality"],
    visibilityProblems: ["Poor Google Business Profile optimization", "Over-reliance on walk-in foot traffic", "Inconsistent social media presence"],
    pricingChallenges: ["Fluctuating exchange rate making pricing volatile", "Customers comparing prices across 20 different shops", "Low net profit margins due to high shop rent"],
    trustIssues: ["Counterfeit products in the market eroding consumer trust", "Lack of written warranty or refund policy"],
    competitionIssues: ["Price wars leading to commoditization", "Aggressive discounting by foreign importers"],
    retentionIssues: ["Customers buy once and shop elsewhere for the next item", "No customer database or birthday rewards"],
    distributionIssues: ["Traffic gridlock in Lagos delaying deliveries", "High cost of intra-state logistics"],
    techGaps: ["Manual bookkeeping using paper notebooks", "Lack of inventory management software", "No USSD or POS backup integration for network downtime"],
    unmetNeeds: ["Verified genuine warranty accessories", "Buy-now-pay-later (BNPL) financing for middle-class buyers", "Home delivery with zero damage risk"],
    evidenceType: "Verified Local Evidence",
    notes: "Interviewed 12 gadget store owners in Ikeja. Over 70% suffer from high rent and epileptic power.",
    dateAdded: "2026-01-15"
  },
  {
    id: "mi-2",
    state: "FCT Abuja",
    lga: "Abuja Municipal (AMAC)",
    city: "Wuse 2 / Garki",
    category: "Catering and Food Services",
    subcategory: "Outdoor Catering",
    operationalChallenges: ["Soaring prices of foodstuff (rice, vegetable oil, gas)", "Securing reliable kitchen staff who stay long-term", "Transporting fragile food warmers and equipment across venues"],
    customerAcquisitionIssues: ["Clients requesting massive discounts for weekend weddings", "Delayed payments (balance after event taking weeks)", "High reliance on word-of-mouth referrals"],
    visibilityProblems: ["No professional food styling portfolio on Instagram/TikTok", "Inability to run targeted Facebook ads to high-net-worth couples"],
    pricingChallenges: ["Inability to update menu prices quickly as market inflation spikes", "Competing with roadside caterers charging 50% less"],
    trustIssues: ["Clients afraid food won't arrive on time or quantity will reduce", "Fear of food poisoning during large corporate events"],
    competitionIssues: ["Oversaturated market with amateur weekend cooks", "Lack of unique culinary signature"],
    retentionIssues: ["Corporate clients switch caterers annually based on who offers lowest bid", "No structured referral bonus"],
    distributionIssues: ["Abuja road check-points and delivery timing logistics for hot meals"],
    techGaps: ["Using WhatsApp chats for contracts without formal digital invoices", "No CRM for tracking past brides and corporate HR managers"],
    unmetNeeds: ["Taste-test subscription boxes for corporate event planners", "Guaranteed on-time delivery bond"],
    evidenceType: "Business Owner Interview",
    notes: "Interviewed 8 upscale caterers in Wuse 2. Cash flow delay from event planners is the #1 killer.",
    dateAdded: "2026-02-01"
  }
];

export const INITIAL_PAIN_POINTS: PainPoint[] = [
  {
    id: "pp-1",
    title: "Epileptic Power Supply & Astronomical Diesel Cost",
    description: "Small businesses spend 35% to 50% of their daily operating expenses on diesel or petrol generators due to national grid collapses, destroying profit margins.",
    categories: ["Retail and Wholesale Supermarket", "Catering and Food Services", "Printing and Branding", "Beauty, Hair & Barbershops"],
    customerGroups: ["Store Owners", "Restaurant Managers", "Factory Operators"],
    frequency: 5,
    severity: 5,
    financialImpact: 5,
    urgency: 5,
    willingnessToPay: 4,
    existingSolutionDissatisfaction: 4,
    totalScore: 92,
    currentSolutions: "Using petrol/diesel generators, solar inverters (high initial cost)",
    whySolutionsFail: "Fuel prices keep rising exponentially; inverters can't power heavy industrial machines (freezers, printing presses).",
    recommendedSolution: "Group solar micro-grid financing or hybrid generator-inverter load balancing systems with deferred payment plans.",
    evidenceSource: "Verified Local Evidence across 36 States",
    confidenceLevel: "High",
    priority: "Critical"
  },
  {
    id: "pp-2",
    title: "Harsh Multiple Taxation and Informal Taskforce Levies ('Agbero')",
    description: "Businesses face overlapping levies from local government councils, state revenue agencies, environmental taskforces, and informal union agents, leading to constant harassment and store closures.",
    categories: ["Retail and Wholesale Supermarket", "Transportation and Logistics", "Hospitality and Tourism", "Fashion and Clothing"],
    customerGroups: ["Shop Owners", "Dispatch Riders", "Market Traders"],
    frequency: 4,
    severity: 4,
    financialImpact: 4,
    urgency: 5,
    willingnessToPay: 5,
    existingSolutionDissatisfaction: 5,
    totalScore: 87,
    currentSolutions: "Negotiating on the spot, paying multiple receipts daily, union membership cards",
    whySolutionsFail: "Aggressive enforcement, fake tax agents, and lack of unified digital billing systems.",
    recommendedSolution: "Automated digital tax compliance wallet with verified QR-code identification to stop illegal double taxation.",
    evidenceSource: "Business Owner Interviews in Lagos, Ibadan, Onitsha",
    confidenceLevel: "High",
    priority: "Critical"
  },
  {
    id: "pp-3",
    title: "Severe Cash Flow Strains Due to Delayed Client Payments & Bad Debt",
    description: "B2B and service-oriented businesses deliver projects or goods on credit, only for clients to delay payment for 60-90 days, causing inventory starvation and salary default.",
    categories: ["Professional Services", "Printing and Branding", "Event Planning and Decoration", "Real Estate and Property"],
    customerGroups: ["Consultants", "Printers", "Event Vendors", "Contractors"],
    frequency: 5,
    severity: 4,
    financialImpact: 5,
    urgency: 4,
    willingnessToPay: 4,
    existingSolutionDissatisfaction: 4,
    totalScore: 85,
    currentSolutions: "Verbal agreements, post-dated cheques (often bouncing), stopping future services",
    whySolutionsFail: "Weak judicial enforcement of commercial debt and cultural aversion to upfront milestone payments.",
    recommendedSolution: "Escrow payment app for Nigerian SMEs with milestone-based automated release and automated WhatsApp reminder bots.",
    evidenceSource: "Customer Interviews & SME Financial Audits",
    confidenceLevel: "High",
    priority: "Critical"
  },
  {
    id: "pp-4",
    title: "Inability to Attract Quality Online Leads Beyond Word-of-Mouth",
    description: "Many traditional business owners rely 100% on walk-in traffic and referrals, making their revenue fluctuate wildly whenever foot traffic in their market drops.",
    categories: ["Fashion and Clothing", "Beauty, Hair & Barbershops", "Education and Schools", "Hospitality and Tourism"],
    customerGroups: ["Tailors", "Salon Owners", "School Proprietors"],
    frequency: 4,
    severity: 3,
    financialImpact: 4,
    urgency: 4,
    willingnessToPay: 4,
    existingSolutionDissatisfaction: 4,
    totalScore: 78,
    currentSolutions: "Posting occasionally on personal WhatsApp status or asking friends to share",
    whySolutionsFail: "Lack of copywriting skills, poor knowledge of targeted Meta (Facebook/Instagram) ads, no lead magnet.",
    recommendedSolution: "Done-for-you local lead generation templates and WhatsApp broadcast sales funnels.",
    evidenceSource: "Field Observations & SME Surveys",
    confidenceLevel: "Moderate",
    priority: "High-Priority"
  }
];

export const INITIAL_PERSONAS: CustomerPersona[] = [
  {
    id: "pers-1",
    category: "Retail and Wholesale Supermarket",
    name: "Mrs. Folashade Adebayo (The Busy Working Mother & Shopper)",
    demographics: "Age 35-48, Married with 3 kids, Lives in Lekki/Ajah, Lagos. Household income ₦700k+/month.",
    motivations: ["Wants convenience and home delivery", "Values product safety and original quality", "Desires time-saving shopping without fighting traffic"],
    buyingBehavior: "Orders via WhatsApp or Instagram on weekends or late evenings after work; pays via instant bank transfer.",
    purchasingObjections: ["Fear of receiving fake or expired items", "High delivery fees within Lagos", "Will delivery happen on time?"],
    frustrations: ["Supermarket queues on Saturdays", "Riders delaying delivery", "Items out of stock after payment"],
    buyingTriggers: ["Running out of household staples", "Flash sales or bundle discounts", "Free home delivery promo"],
    priceSensitivity: "Medium",
    competitorReasons: "Switches to Jumia or neighborhood stores if delivery is faster or cheaper."
  },
  {
    id: "pers-2",
    category: "Catering and Food Services",
    name: "Chief Emeka Okafor (Corporate Event Convener)",
    demographics: "Age 42-60, Corporate Executive / Business Owner in Victoria Island / Abuja.",
    motivations: ["Wants high-end presentation that impresses VIP guests", "Zero margin for food shortage or delay at events", "Reliability and professional invoice documentation"],
    buyingBehavior: "Researches via Instagram and recommendations; requests tasting session before signing contract; pays in milestone tranches.",
    purchasingObjections: ["Can I trust this caterer with 500 VIP guests?", "What happens if food gets cold?", "Hidden extra costs"],
    frustrations: ["Caterers switching ingredients at the last minute", "Poor hygiene or unprofessional servers"],
    buyingTriggers: ["Urgent upcoming AGMs, weddings, or corporate end-of-year parties"],
    priceSensitivity: "Low",
    competitorReasons: "Sticks with caterers who have flawless reputation and great packaging."
  }
];

export const INITIAL_DIAGNOSIS: BusinessDiagnosisItem[] = [
  {
    id: "diag-1",
    category: "Visibility & Online Presence",
    score: 4,
    bottleneckSummary: "Business depends solely on physical foot traffic and occasional WhatsApp status updates. Google Business Profile is unoptimized.",
    recommendedActions: [
      "Claim and optimize Google Business Profile with exact street address and phone number.",
      "Post 3 before-and-after photos or video reels weekly on Instagram & TikTok.",
      "Setup a simple mobile landing page with a direct WhatsApp order button."
    ]
  },
  {
    id: "diag-2",
    category: "Offer Packaging & Pricing",
    score: 5,
    bottleneckSummary: "Selling commodity items with thin margins. Competing purely on cheap price against dozens of identical competitors.",
    recommendedActions: [
      "Create high-value product bundles instead of selling single items.",
      "Add risk-reversal guarantees (e.g., 7-day money-back or free alteration guarantee).",
      "Shift marketing message from price to speed, convenience, and superior durability."
    ]
  },
  {
    id: "diag-3",
    category: "Lead Generation & CRM",
    score: 3,
    bottleneckSummary: "No structured customer database. Inquiries in WhatsApp chats get lost after 3 days without follow-up.",
    recommendedActions: [
      "Adopt the Business Growth Engine offline CRM to log every single enquiry.",
      "Implement a 3-step automated follow-up sequence for quote recipients.",
      "Collect customer phone numbers and birthdays for automated loyalty rewards."
    ]
  }
];

export const INITIAL_OFFERS: BusinessOffer[] = [
  {
    id: "off-1",
    category: "Retail and Wholesale Supermarket",
    uvp: "Original, factory-sealed goods delivered to your doorstep in 2 hours with a 100% money-back guarantee against defects.",
    coreOffer: "The Family Staple Bulk Bundle (Rice, Oil, Provisions) delivered monthly with free doorstep drop-off.",
    premiumOffer: "VIP Executive Grocery Subscription: Personal shopper + priority delivery + zero surcharge on imported items.",
    entryLevelOffer: "First-Time Buyer Starter Basket with free household detergent sample.",
    bundles: "Buy 10kg Rice + 5L Vegetable Oil & get 1kg Semovita free.",
    riskReversal: "Test our products upon delivery. If seal is broken or quality is subpar, return it instantly at zero delivery cost.",
    pricingStrategy: "Value-based bundle pricing with 15% savings compared to buying items individually.",
    objectionResponses: [
      { objection: "Your price is higher than open market.", response: "Our price includes doorstep delivery and 100% authenticity guarantee, saving you transport costs, market stress, and counterfeit risks." },
      { objection: "How do I know you won't run away with my money?", response: "We are a registered Nigerian business with a physical store at [Location]. You can also pay on delivery for first orders." }
    ]
  }
];

export const INITIAL_MARKETING_ASSETS: MarketingAsset[] = [
  {
    id: "mkt-1",
    title: "WhatsApp Broadcast Sales Message (AIDA Framework)",
    type: "WhatsApp Promo",
    framework: "AIDA",
    targetLanguage: "Nigerian English",
    category: "Retail and Wholesale Supermarket",
    content: `🚨 ATTENTION LAGOS & ABUJA HOMEOWNERS! 🚨

Are you tired of market stress, fuel traffic, and buying watered-down provisions? 😤

Say goodbye to market wahala! Get 100% original, factory-sealed household provisions delivered directly to your doorstep in less than 2 hours. 📦✨

✔ 100% Genuine Products Guaranteed
✔ Free Doorstep Delivery on Bulk Orders
✔ Pay on Delivery Available for First-Time Customers

Don't stress yourself this weekend. Let us handle your shopping while you relax with your family. 

📲 Click the link below to chat with us on WhatsApp and place your order right now:
https://wa.me/2348000000000?text=Hello,%20I%20want%20to%20order%20my%20household%20provisions%20today!`
  },
  {
    id: "mkt-2",
    title: "Pidgin English TikTok / Instagram Reel Script (PAS Framework)",
    type: "TikTok Script",
    framework: "PAS",
    targetLanguage: "Pidgin English",
    category: "Fashion and Clothing",
    content: `[Visual: Tailor shaking head holding a phone showing angry client message]

Speaker: "My people, wetin dey happen to tailors for Naija sef? 😩 You give cloth for Owambe, party don pass, cloth never ready! E dey pain person die!

Problem: E no suppose be like that. Why you go pay money, come dey run up and down for tailor shop every weekend?

Agitation: When wedding or naming ceremony reach, na that time your tailor go switch off him phone or start giving you fake excuse about 'nepa take light' or 'machine spoil'. Na so your blood go dey hot!

Solution: Relax! At [Business Name], we give you 100% Delivery Guarantee. If your traditional or corporate wear no reach 48 hours before your event, we refund your money AND give you another dress free! 💯🔥

Call us today or click link for your flawless bespoke wear without stories!"`
  }
];

export const INITIAL_CRM_LEADS: CRMLead[] = [
  {
    id: "lead-1",
    name: "Mrs. Chinwe Okoro",
    businessName: "Private Client (Wife)",
    phone: "08031234567",
    email: "chinwe.o@gmail.com",
    location: "Lekki Phase 1, Lagos",
    stage: "Offer Sent",
    interest: "Monthly Family Food Bundle",
    estimatedValue: 120000,
    leadSource: "Instagram Ad",
    notes: "Requested price list for family bundle. Sent PDF catalog with delivery terms.",
    lastContactDate: "2026-03-01",
    nextFollowUpDate: "2026-03-05"
  },
  {
    id: "lead-2",
    name: "Dr. Aliyu Ibrahim",
    businessName: "Northern Heights Clinic",
    phone: "08098765432",
    email: "dr.aliyu@nhc.edu.ng",
    location: "Wuse 2, Abuja",
    stage: "Negotiation",
    interest: "Corporate Catering / Staff Lunch",
    estimatedValue: 450000,
    leadSource: "Referral",
    notes: "Needs daily lunch packs for 25 medical staff. Negotiating discount for 3-month contract.",
    lastContactDate: "2026-03-02",
    nextFollowUpDate: "2026-03-04"
  },
  {
    id: "lead-3",
    name: "Tunde Bakare",
    businessName: "TB Logistics",
    phone: "08023456789",
    email: "tunde@tblogistics.ng",
    location: "Ikeja, Lagos",
    stage: "New Lead",
    interest: "Bulk Inverter Backup Setup",
    estimatedValue: 850000,
    leadSource: "Google Search",
    notes: "Enquired about office solar inverter setup to beat high diesel cost.",
    lastContactDate: "2026-03-03",
    nextFollowUpDate: "2026-03-04"
  }
];

export const INITIAL_LOST_OPPORTUNITIES: LostOpportunity[] = [
  {
    id: "lost-1",
    customerName: "Mr. Segun Peters",
    productOrService: "Custom Ankara Uniforms (50 pieces)",
    estimatedValue: 350000,
    enquiryDate: "2026-02-10",
    lossReason: "Price objection (Found a cheaper competitor in Balogun market)",
    objection: "Your price of ₦7,000 per piece is too high compared to ₦5,000 elsewhere.",
    recoveryStrategy: "Send follow-up message offering premium Nigerian cotton with free embroidery branding and flexible 2-part milestone payment.",
    recovered: false,
    actualRevenueRecovered: 0
  }
];

export const INITIAL_RETENTION_RECORDS: RetentionRecord[] = [
  {
    id: "ret-1",
    customerName: "Mrs. Nkechi Nnamdi",
    phone: "08055554444",
    lastPurchaseDate: "2026-02-01",
    totalSpent: 240000,
    repeatPurchaseReminderDate: "2026-03-01",
    loyaltyPoints: 1200,
    satisfactionScore: 5
  },
  {
    id: "ret-2",
    customerName: "Alhaji Bello Sanni",
    phone: "08033332222",
    lastPurchaseDate: "2026-02-15",
    totalSpent: 550000,
    repeatPurchaseReminderDate: "2026-03-15",
    loyaltyPoints: 2750,
    satisfactionScore: 5
  }
];

export const INITIAL_ACTION_PLANS: ActionPlan[] = [
  {
    id: "ap-1",
    timeframe: "Immediate (24 hrs)",
    action: "Claim & Optimize Google Business Profile & WhatsApp Business Catalog",
    whyItMatters: "Instantly captures high-intent local searchers looking for trusted vendors in your Nigerian city.",
    howToImplement: "Go to business.google.com, add exact address in your LGA, phone number, operating hours, and clear catalog photos.",
    toolsRequired: "Smartphone, Google Maps app",
    estimatedCost: "Free",
    expectedOutcome: "First 5-10 organic local map inquiries within 7 days",
    kpi: "Profile completeness 100%",
    completed: true
  },
  {
    id: "ap-2",
    timeframe: "7-Day Growth Plan",
    action: "Launch a WhatsApp Broadcast Sales Campaign with Risk-Reversal Offer",
    whyItMatters: "Directly reaches your warmest existing contacts and past buyers without spending money on ads.",
    howToImplement: "Use the Business Growth Engine Marketing Asset Generator to copy a high-converting WhatsApp message, customize your price, and broadcast to 100+ contacts.",
    toolsRequired: "WhatsApp Business app",
    estimatedCost: "Free",
    expectedOutcome: "3 to 7 immediate orders or qualified enquiries",
    kpi: "Number of replies and sales generated",
    completed: false
  },
  {
    id: "ap-3",
    timeframe: "30-Day Growth Plan",
    action: "Setup Offline CRM and Implement 3-Step Follow-Up Sequence",
    whyItMatters: "Recovers 30% of lost sales that currently slip through the cracks of unanswered chats.",
    howToImplement: "Log all customer enquiries into the CRM module and schedule automated reminder alarms for Day 1, Day 3, and Day 7 after giving price quotes.",
    toolsRequired: "Business Growth Engine App",
    estimatedCost: "Free",
    expectedOutcome: "Increase conversion rate from enquiries to paid orders by 25%",
    kpi: "Conversion rate percentage",
    completed: false
  },
  {
    id: "ap-4",
    timeframe: "90-Day Strategy",
    action: "De-commoditize Your Offer and Establish Strategic Partnership",
    whyItMatters: "Protects your business from inflation price wars by building a unique bundle and partnering with complementary vendors.",
    howToImplement: "Partner with non-competing businesses targeting the exact same customer profile (e.g., event planners partnering with caterers and makeup artists).",
    toolsRequired: "Partnership agreement template, joint promotional flyer",
    estimatedCost: "₦10,000 - ₦25,000 for joint marketing",
    expectedOutcome: "Steady stream of referral clients with zero ad spend",
    kpi: "Monthly recurring revenue and partner referral volume",
    completed: false
  }
];
