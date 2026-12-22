export type TrackId = 'trades' | 'appointments';

export interface IndustryProfile {
  id: string;
  track: TrackId;
  name: string;
  tagline: string;
  avgJobValue: number;
  missedPerWeek: number;
  sampleCaller: string;
  sampleBusiness: string;
  sampleIssue: string;
  sampleAiReply: string;
  sampleCustomerReply: string;
  outcomeLabel: string;
  outcomeAmount: string;
  highlights: string[];
  trustLicense: string;
  trustInsurance: string;
  trustYears: string;
  trustRating: string;
  trustReviews: number;
}

export const tickerItems: string[] = [
  "Mike's Plumbing (Dallas, TX) recovered $840 in missed calls this week",
  "Bella Cuts Salon (Plano, TX) booked 14 appointments via WhatsApp AI",
  "Apex HVAC Pro (Fort Worth, TX) collected $1,240 via 1-click Stripe invoice",
  "TR Electrical (Frisco, TX) closed 30% faster using Servton Trust Card",
  "Glow Med Spa (Irving, TX) filled 4 same-day cancellations from waitlist",
  "River City Plumbing (Arlington, TX) booked $2,100 in emergency repairs on site",
  "Summit Auto Care (McKinney, TX) captured $940 while the lead tech was under a lift",
  "Green Valley Landscaping (Richardson, TX) earned 9 new 5-star Google reviews",
];

export const heroStats = [
  { value: '< 30s', label: 'AI missed-call response time' },
  { value: '$840+', label: 'Avg. weekly revenue recovered' },
  { value: '0', label: 'Changes to your phone number' },
  { value: '$45/mo', label: 'Flat pricing — zero payment markup' },
];

export const industryProfiles: IndustryProfile[] = [
  {
    id: 'plumbing',
    track: 'trades',
    name: 'Plumbing',
    tagline: 'Never lose an emergency pipe burst while you are under a sink.',
    avgJobValue: 320,
    missedPerWeek: 4,
    sampleCaller: 'James W.',
    sampleBusiness: "Mike's Plumbing & Drain",
    sampleIssue: 'Kitchen main line backing up, water near cabinets — need someone today.',
    sampleAiReply:
      "Hi! I'm the assistant for Mike's Plumbing. Mike is on a job right now — what plumbing issue can we help with? Reply here or tap below for priority dispatch.",
    sampleCustomerReply: 'Water heater is leaking in the garage! Can you come out today?',
    outcomeLabel: 'Dispatched & Deposit Paid',
    outcomeAmount: '$485',
    highlights: [
      'Conditional Call Forwarding keeps your existing business number',
      'Instant RCS photo intake so you quote accurately before rolling a truck',
      'Dispatch Kanban: New → Quoted → Dispatched → Paid',
      'Auto-attached license, insurance & Google rating Trust Card',
    ],
    trustLicense: 'TX-PLB-84920',
    trustInsurance: 'Hiscox $2M General Liability',
    trustYears: '12 yrs in business',
    trustRating: '4.9',
    trustReviews: 148,
  },
  {
    id: 'hvac',
    track: 'trades',
    name: 'HVAC & Mechanical',
    tagline: 'Capture peak-season AC & furnace calls before callers dial the next contractor.',
    avgJobValue: 460,
    missedPerWeek: 5,
    sampleCaller: 'Rachel D.',
    sampleBusiness: 'Apex Climate HVAC',
    sampleIssue: 'AC blowing warm air — house is 84°F with two kids.',
    sampleAiReply:
      "Hi! Thanks for calling Apex Climate HVAC. Our techs are in the field right now — is your AC or heating down? Share your zip code and we'll get you on today's route.",
    sampleCustomerReply: 'AC stopped cooling in 75024 (Plano). Compressor outside is humming.',
    outcomeLabel: 'Same-Day Tune-Up & Repair',
    outcomeAmount: '$640',
    highlights: [
      'Ghost Lead Engine converts abandoned peak-summer calls in <30 seconds',
      '1-click multi-option estimates & Stripe ACH / card invoicing',
      'Automatic seasonal maintenance & filter-change follow-up campaigns',
      'Google review + final invoice link bundled in one clean message',
    ],
    trustLicense: 'TACLA-99214C',
    trustInsurance: 'Travelers Commercial $2M',
    trustYears: '9 yrs in business',
    trustRating: '4.9',
    trustReviews: 216,
  },
  {
    id: 'electrical',
    track: 'trades',
    name: 'Electrical',
    tagline: 'Win panel upgrades & EV charger jobs with instant credentials and fast quotes.',
    avgJobValue: 380,
    missedPerWeek: 4,
    sampleCaller: 'David K.',
    sampleBusiness: 'TR Master Electrical',
    sampleIssue: 'Looking for a quote on a Tesla Wall Connector install in a 2-car garage.',
    sampleAiReply:
      "Hi! This is TR Master Electrical's AI dispatcher. Tom is on-site — tell us what electrical project or repair you need, or snap a quick photo of your breaker panel.",
    sampleCustomerReply: 'Need a 240V EV charger installed. Sending a photo of my 200A panel now.',
    outcomeLabel: 'Quoted via RCS & Booked',
    outcomeAmount: '$1,150',
    highlights: [
      'Trust Profile Card shows Master Electrician license & insurance immediately',
      'Collect breaker panel photos via webform link before quoting',
      'Zero markup Stripe deposits for parts & permit procurement',
      'Automated 5-star Google review requests right after sign-off',
    ],
    trustLicense: 'TECL-31804',
    trustInsurance: 'Next Insurance $2M Bonded',
    trustYears: '14 yrs in business',
    trustRating: '5.0',
    trustReviews: 112,
  },
  {
    id: 'roofing',
    track: 'trades',
    name: 'Roofing & Exteriors',
    tagline: 'Respond first after every storm — while competitors are still checking voicemail.',
    avgJobValue: 1250,
    missedPerWeek: 3,
    sampleCaller: 'Carlos M.',
    sampleBusiness: 'Summit Ridge Roofing',
    sampleIssue: 'Missing shingles after last night’s hail storm, active ceiling spot.',
    sampleAiReply:
      "Hi! Summit Ridge Roofing here. Our crew is up on a roof right now — do you have storm damage or a leak? Reply with your address for a same-day inspection slot.",
    sampleCustomerReply: 'Yes, 412 Oak Crest Dr. Need an emergency tarp and inspection.',
    outcomeLabel: 'Inspection Scheduled',
    outcomeAmount: '$1,850',
    highlights: [
      'Storm-surge missed call capture with zero busy signals',
      'Instant proof-of-work gallery & warranty credentials in message #1',
      'Email-primary formal estimates & Stripe/ACH progress invoices',
      'Local "roof repair near me" SEO website add-on ready in minutes',
    ],
    trustLicense: 'RCAT-77412',
    trustInsurance: 'Liberty Mutual $3M Liability',
    trustYears: '16 yrs in business',
    trustRating: '4.9',
    trustReviews: 189,
  },
  {
    id: 'auto',
    track: 'trades',
    name: 'Auto Repair & Detailing',
    tagline: 'Keep bays full without pulling mechanics off the lift to answer the phone.',
    avgJobValue: 410,
    missedPerWeek: 5,
    sampleCaller: 'Marcus T.',
    sampleBusiness: 'Precision Auto Works',
    sampleIssue: '2021 Ford F-150 brake squeal + 60k mile inspection.',
    sampleAiReply:
      "Hi! Precision Auto Works here — we're in the bays right now. Reply with your vehicle year/make/model and what's going on, and we'll text back an estimate & drop-off time.",
    sampleCustomerReply: '2021 F-150 front brakes + oil change. Can I drop off tomorrow at 8am?',
    outcomeLabel: 'Bay Reserved & Approved',
    outcomeAmount: '$540',
    highlights: [
      'Captures vehicle info & symptoms automatically while hands are greasy',
      'Digital inspection quote approvals via SMS/RCS — no phone tag',
      'Text-to-pay invoice links so cars are paid before pickup',
      'Automated 6-month service & oil-change retention reminders',
    ],
    trustLicense: 'ASE Blue Seal Certified',
    trustInsurance: 'Garagekeepers $1.5M Policy',
    trustYears: '11 yrs in business',
    trustRating: '4.8',
    trustReviews: 264,
  },
  {
    id: 'salons',
    track: 'appointments',
    name: 'Hair Salons & Barbers',
    tagline: 'Fill every chair via WhatsApp & SMS while your hands are with a client.',
    avgJobValue: 145,
    missedPerWeek: 6,
    sampleCaller: 'Elena G.',
    sampleBusiness: 'Bella Cuts Studio',
    sampleIssue: 'Looking for balayage + trim this Friday afternoon.',
    sampleAiReply:
      "Hi Elena! Bella Cuts AI here — our stylists are with clients. We have Friday at 1:30 PM or 3:45 PM open for Balayage + Trim ($165). Tap a slot to reserve with a $30 deposit!",
    sampleCustomerReply: '1:30 PM works! Just paid the $30 deposit.',
    outcomeLabel: 'Booked + $30 Deposit Paid',
    outcomeAmount: '$165',
    highlights: [
      'WhatsApp AI booking bot syncs live with your Google Calendar',
      'Collect Stripe booking deposits automatically to stop no-shows',
      'Smart cancellation waitlist refills open chairs in minutes',
      'Automated rebook reminders every 6–8 weeks',
    ],
    trustLicense: 'TX Cosmetology #CS-44109',
    trustInsurance: 'Beauty & Bodywork Insured',
    trustYears: '7 yrs in business',
    trustRating: '5.0',
    trustReviews: 318,
  },
  {
    id: 'medspa',
    track: 'appointments',
    name: 'Med Spas & Aesthetics',
    tagline: 'Turn every Instagram, Google & phone inquiry into a deposited treatment.',
    avgJobValue: 390,
    missedPerWeek: 5,
    sampleCaller: 'Sophia R.',
    sampleBusiness: 'Glow Med Spa & Laser',
    sampleIssue: 'Interested in HydraFacial + consultation pricing for next week.',
    sampleAiReply:
      "Welcome to Glow Med Spa! Our front desk is assisting a guest. Our Signature HydraFacial is $225 (45 min). Want me to hold Tuesday at 11:00 AM or Thursday at 4:00 PM?",
    sampleCustomerReply: 'Thursday at 4:00 PM please! Can I add dermaplaning?',
    outcomeLabel: 'Consult + Treatment Locked',
    outcomeAmount: '$310',
    highlights: [
      '24/7 AI Concierge answers treatment FAQs & pricing instantly',
      'WhatsApp & SMS intake forms + Stripe deposit capture',
      'Waitlist auto-blast fills high-value cancellation slots immediately',
      'VIP package follow-ups & Google review automation after visit',
    ],
    trustLicense: 'Board-Certified Medical Director',
    trustInsurance: 'MedSpa Liability $3M',
    trustYears: '8 yrs in business',
    trustRating: '4.9',
    trustReviews: 241,
  },
  {
    id: 'wellness',
    track: 'appointments',
    name: 'Clinics, Grooming & Wellness',
    tagline: 'Zero front-desk bottlenecks. Seamless reminders, deposits, and 5-star reviews.',
    avgJobValue: 180,
    missedPerWeek: 6,
    sampleCaller: 'Hannah B.',
    sampleBusiness: 'Vitality Chiro & Recovery',
    sampleIssue: 'New patient sports massage + adjustment availability this week.',
    sampleAiReply:
      "Hi! Vitality Recovery here — we're with a client right now. New patient sessions are 60 mins ($160). Tap below to pick a time on our live calendar!",
    sampleCustomerReply: 'Booked Wednesday 2 PM and completed the intake form!',
    outcomeLabel: 'New Patient Confirmed',
    outcomeAmount: '$160',
    highlights: [
      'Two-way SMS & WhatsApp appointment confirmations reduce no-shows 68%',
      'Unified client timeline with visit notes, payments & messages',
      'Online booking widget embedded on your Servton-hosted website',
      'Automated review links turn happy clients into local SEO rankings',
    ],
    trustLicense: 'Licensed Practitioners #WL-9182',
    trustInsurance: 'Professional Malpractice Insured',
    trustYears: '10 yrs in business',
    trustRating: '4.9',
    trustReviews: 194,
  },
];

export const problemCards = [
  {
    stat: '62%',
    title: 'Callers hang up on voicemail',
    body: "Six out of ten callers won't leave a message. They hang up and dial the next business listed on Google Maps — and you never even know you lost the job.",
    barPercent: 62,
    tag: 'Silent Lead Loss',
  },
  {
    stat: '$1,425',
    title: 'Lost every single week',
    body: 'At an average service ticket of $285, missing just 3–5 calls per week while on a job site or with a client quietly drains over $5,700 a month.',
    barPercent: 78,
    tag: 'Weekly Revenue Leak',
  },
  {
    stat: '21×',
    title: 'Drop in conversion after 30 min',
    body: 'Calling back at 6 PM after finishing work is too late. Homeowners and clients book the first responsive pro who texts back with clarity and credentials.',
    barPercent: 88,
    tag: 'Speed-to-Lead Cliff',
  },
  {
    stat: '3.5×',
    title: 'More clicks with 50+ reviews',
    body: 'You deliver 5-star work, but forgetting to ask leaves your Google Business Profile behind competitors who automate review requests after every job.',
    barPercent: 70,
    tag: 'Local SEO Gap',
  },
];

export const howItWorksSteps = [
  {
    step: '01',
    title: 'Missed Call Intercepted',
    rail: 'Telnyx CCF · Keep Your Number',
    railColor: 'bg-[#FFF1ED] text-[#B82D0E] border-[#F24E29]/30',
    description:
      'When you cannot answer, Conditional Call Forwarding triggers Servton automatically — zero number porting and zero changes to your mobile.',
  },
  {
    step: '02',
    title: 'AI Replies in < 30 Seconds',
    rail: 'RCS / SMS + Trust Card',
    railColor: 'bg-[#073B4C]/10 text-[#073B4C] border-[#073B4C]/25',
    description:
      'Your AI Dispatcher texts back immediately with your Trust Profile Card, captures job details & photos, and keeps the customer from calling anyone else.',
  },
  {
    step: '03',
    title: 'Lead Lands in Visual CRM',
    rail: 'Kanban Pipeline + Unified Inbox',
    railColor: 'bg-[#0E6A85]/12 text-[#0A5368] border-[#0E6A85]/25',
    description:
      'Every missed call, webform, and WhatsApp chat becomes an organized lead card with priority, job value, and full conversation history — zero typing.',
  },
  {
    step: '04',
    title: 'Quote, Book & Get Paid',
    rail: 'Email Invoice + Stripe / PayPal',
    railColor: 'bg-amber-500/15 text-amber-800 border-amber-500/35',
    description:
      'Send 1-click estimates via RCS, sync bookings to Google Calendar with Stripe deposits, and send formal email invoices with zero platform fee markup.',
  },
  {
    step: '05',
    title: '5-Star Review Collected',
    rail: 'RCS + Google Business Profile',
    railColor: 'bg-[#073B4C]/10 text-[#073B4C] border-[#073B4C]/25',
    description:
      'Once the job is complete, one streamlined message sends the final payment link and Google review request together — compounding your local rank.',
  },
];

export const messagingRails = [
  {
    id: 'rcs',
    badge: 'RCS / SMS',
    badgeClass: 'bg-[#D93815] text-white',
    accentBorder: 'border-[#FF8A6B]/40',
    title: 'Instant Action & Push Rail',
    rule: 'Used for time-critical missed calls, quotes & reviews',
    items: [
      'Sub-30s missed call text-back with Trust Profile Card',
      'Rich webform link for job description & photo upload',
      'Instant quote approval buttons & arrival updates',
      'Combined final payment nudge + Google review request',
    ],
  },
  {
    id: 'whatsapp',
    badge: 'WhatsApp Business',
    badgeClass: 'bg-[#15803D] text-white',
    accentBorder: 'border-emerald-400/35',
    title: 'Conversational AI Booking Rail',
    rule: 'Pull-only — customer starts from Google or your website',
    items: [
      '24/7 AI booking assistant connected to Google Calendar',
      'Automated Stripe deposit capture inside chat flow',
      'Approved 24-hour utility templates & waitlist refills',
      'Seamless human takeover from your unified inbox',
    ],
  },
  {
    id: 'email',
    badge: 'Email + SMS Nudge',
    badgeClass: 'bg-white text-[#042530]',
    accentBorder: 'border-white/25',
    title: 'Durable Records & Payment Rail',
    rule: 'Email-primary for high-trust invoices & receipts',
    items: [
      'Itemized formal invoices with Stripe & PayPal links',
      'Zero SMS link hesitation — customers trust branded email',
      'Automatic SMS reminder nudges for unpaid balances',
      'Instant paid receipts & accounting-ready history',
    ],
  },
];

export interface ComparisonRow {
  feature: string;
  servton: string | boolean;
  housecallPro: string | boolean;
  jobber: string | boolean;
  voicemail: string | boolean;
  highlight?: boolean;
}

export const comparisonRows: ComparisonRow[] = [
  {
    feature: 'Starting Price (All Core Essentials)',
    servton: '$45/mo',
    housecallPro: '$79/mo',
    jobber: '$49/mo',
    voicemail: '$0 (costs $1,425/wk)',
    highlight: true,
  },
  {
    feature: 'Sub-30s AI Missed-Call Text-Back',
    servton: 'Included (Starter)',
    housecallPro: 'Add-on / Higher tier',
    jobber: 'Add-on ($99+/mo)',
    voicemail: false,
    highlight: true,
  },
  {
    feature: 'Keep Existing Phone Number (No Porting)',
    servton: true,
    housecallPro: 'Separate VoIP line',
    jobber: 'Dedicated line add-on',
    voicemail: true,
  },
  {
    feature: 'Auto-Attached Trust Profile Card (License & Reviews)',
    servton: true,
    housecallPro: false,
    jobber: false,
    voicemail: false,
    highlight: true,
  },
  {
    feature: 'WhatsApp AI Booking Bot + Deposits',
    servton: 'Included (Pro)',
    housecallPro: false,
    jobber: false,
    voicemail: false,
  },
  {
    feature: 'Visual Kanban CRM & Unified Inbox',
    servton: true,
    housecallPro: 'Essentials ($149+)',
    jobber: 'Connect ($149+)',
    voicemail: false,
  },
  {
    feature: 'Zero Markup on Stripe / ACH Fees',
    servton: 'Pass-through (0% markup)',
    housecallPro: '2.59%–3.49% managed',
    jobber: '2.9% + 30¢ managed',
    voicemail: false,
  },
  {
    feature: 'Done-for-You Website + Local SEO Add-on',
    servton: '$149 once + $5/mo',
    housecallPro: 'Extra service tier',
    jobber: 'Basic landing page',
    voicemail: false,
  },
  {
    feature: 'Live Setup Time',
    servton: 'Under 10 minutes',
    housecallPro: 'Days + onboarding calls',
    jobber: 'Hours to days',
    voicemail: 'Instant',
  },
];

export const testimonials = [
  {
    track: 'Trades',
    stars: 5,
    quote:
      "I was losing 4–5 calls every week while under a sink or crawling in an attic. Servton catches every missed call and texts the homeowner my license, reviews, and booking form before I've even wiped my hands. It paid for itself six times over in month one.",
    initials: 'MK',
    name: 'Mike Kowalski',
    role: "Owner, Mike's Plumbing · Dallas, TX",
    metric: '$1,100 recovered in month 1',
    accent: 'bg-[#D93815] text-white',
  },
  {
    track: 'Appointments',
    stars: 5,
    quote:
      "The WhatsApp AI booking bot changed our salon. Clients tap Chat straight from Google Maps, pick an open chair, and pay the $30 Stripe deposit while I'm doing color. No-shows dropped to almost zero and my calendar fills itself.",
    initials: 'SL',
    name: 'Sarah Lin',
    role: 'Founder, Bella Cuts Studio · Plano, TX',
    metric: '+14 WhatsApp bookings in 2 weeks',
    accent: 'bg-white text-[#073B4C]',
  },
  {
    track: 'Trades',
    stars: 5,
    quote:
      "We looked at Housecall Pro and Jobber, but they wanted $200+/mo for bloated software my crew wouldn't touch. Servton's Trust Profile Card alone helps me close 30% faster because homeowners see my master license and 4.9★ rating before we even speak.",
    initials: 'TR',
    name: 'Tom Ramirez',
    role: 'Owner, TR Master Electrical · Fort Worth, TX',
    metric: '30% faster quote approvals',
    accent: 'bg-[#13637D] text-white',
  },
];

export interface PricingPlan {
  id: 'starter' | 'pro';
  name: string;
  badge?: string;
  monthlyPrice: number;
  annualPrice: number;
  tagline: string;
  cta: string;
  features: { label: string; included: boolean; tag?: string }[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 45,
    annualPrice: 36,
    tagline:
      'Everything a solo operator or small crew needs to stop leaking calls and get paid faster. Pays for itself with one recovered job.',
    cta: 'Start 14-Day Free Trial',
    features: [
      { label: 'Missed call capture (Conditional Call Forwarding via Telnyx)', included: true },
      { label: 'AI Dispatcher — sub-30s reply & automatic lead capture', included: true },
      { label: 'Visual Kanban Lead CRM & Unified Inbox', included: true },
      { label: 'Two-way RCS / SMS messaging & customer webforms', included: true },
      { label: 'Built-in Trust Profile Card (auto-attached to message #1)', included: true },
      { label: 'Quote composer + email invoices with Stripe links (0% markup)', included: true },
      { label: 'Google Business Profile sync + automated review requests', included: true },
      { label: 'Customer-initiated WhatsApp chat inbox', included: true },
      { label: 'Google Calendar two-way sync & booking deposits', included: false, tag: 'Pro' },
      { label: 'WhatsApp AI Booking Bot & template library', included: false, tag: 'Pro' },
      { label: 'Cancellation waitlist auto-refill & retention campaigns', included: false, tag: 'Pro' },
      { label: 'Local SEO keyword tracker & revenue analytics', included: false, tag: 'Pro' },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Most Popular',
    monthlyPrice: 105,
    annualPrice: 84,
    tagline:
      'Full revenue autopilot for growing trade crews, salons, and clinics that want AI bookings, deposits, waitlist refills, and local SEO.',
    cta: 'Start Pro Free Trial',
    features: [
      { label: 'Everything in Starter — unlimited lead capture', included: true },
      { label: 'Two-way Google Calendar sync & online booking widget', included: true },
      { label: '24/7 WhatsApp AI Booking Bot + utility template library', included: true },
      { label: 'Stripe booking deposits & PayPal checkout option', included: true },
      { label: 'Smart cancellation waitlist & 1-tap rebooking', included: true },
      { label: 'Advanced Local SEO health score & keyword rankings', included: true },
      { label: 'Revenue & Ghost Lead conversion analytics dashboard', included: true },
      { label: 'Full custom AI Dispatcher training & FAQ scripts', included: true },
      { label: 'Automated multi-channel retention & seasonal campaigns', included: true },
      { label: 'Priority onboarding & live trade support', included: true },
    ],
  },
];

export const faqs = [
  {
    q: 'Do I have to change my business phone number or port it to Servton?',
    a: 'Never. Servton uses Conditional Call Forwarding (CCF) through Telnyx. Your phone rings normally — only when you decline, are busy, or cannot answer does Servton intercept the call and reply within 30 seconds. Your customers never notice a number change.',
  },
  {
    q: 'How is Servton different from Housecall Pro, Jobber, or GoHighLevel?',
    a: 'Traditional FSM platforms start at $79–$299+/mo and charge extra for AI call answering or take days to configure. Servton is laser-focused on Revenue Automation: capturing missed calls in <30 seconds, proving your credibility immediately via your Trust Profile Card, booking via SMS/WhatsApp, and collecting pass-through Stripe payments — all starting at $45/mo with a 10-minute setup.',
  },
  {
    q: 'Does Servton take a percentage or markup on my Stripe payments?',
    a: 'Zero markup. Stripe’s standard processing rates pass straight through to you (2.9% + $0.30 for cards, 0.8% capped at $5 for ACH bank transfers). You keep 100% of what you earn.',
  },
  {
    q: 'How does the Trust Profile Card handle my license and insurance info?',
    a: 'Your license number, insurance carrier, years in business, live Google rating, and proof-of-work photos are auto-attached to your first message so leads trust you immediately. Self-attested details are transparently labeled "As stated by the business owner" — keeping you honest and compliant.',
  },
  {
    q: 'Does Servton work for both field trades AND appointment businesses like salons or med spas?',
    a: 'Yes! During onboarding you select Track A (Trades & Home Services: Plumbing, HVAC, Electrical, Roofing, Auto) for a dispatch-ready Kanban workflow, or Track B (Appointments & Client Services: Salons, Med Spas, Clinics, Grooming) for WhatsApp booking, calendar sync, deposits, and waitlist refills.',
  },
  {
    q: 'Can I cancel anytime? Are there setup fees or annual lock-ins?',
    a: 'No setup fees, no long-term contracts, and no cancellation penalties. Every plan starts with a 14-day free trial (no credit card required), and you can switch plans or cancel in two clicks.',
  },
];
