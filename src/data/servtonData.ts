export type TrackId = 'trades' | 'appointments';

export interface IndustryProfile {
  id: string;
  track: TrackId;
  name: string;
  tagline: string;
  sampleCaller: string;
  sampleBusiness: string;
  sampleExchange: { speaker: string; text: string; isDispatcher?: boolean }[];
  sampleLeadNote: string;
  highlights: string[];
}

export const heroStats = [
  { value: 'Day and night', label: "Answers new callers when you can't" },
  { value: 'Keep your number', label: 'Forward missed calls from your current phone' },
  { value: '$45 a month', label: 'Starter plan, cancel any time' },
  { value: 'No markup', label: "Servton adds nothing to Stripe's card fees" },
];

export const industryProfiles: IndustryProfile[] = [
  {
    id: 'plumbing',
    track: 'trades',
    name: 'Plumbing',
    tagline: "Answer new callers while you're under a sink or on a roof, and keep every job detail in one place.",
    sampleCaller: 'Caller',
    sampleBusiness: 'Example Plumbing',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Plumbing. I'm the AI Dispatcher, and this call may be recorded. What can we help you with?",
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'My water heater is leaking in the garage and I shut off the valve.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Got it. Can Example Plumbing send you text updates about this request, including a link to add a photo and review your details? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'Yes.',
      },
    ],
    sampleLeadNote: 'Lead board: Urgent. Water heater leak, garage. Text agreed. Alert sent to owner.',
    highlights: [
      'Keep your current phone number and forward missed calls',
      'AI Dispatcher answers new callers and asks if they want a text link to upload photos',
      'Repeating alerts for urgent leads until you check them',
      'Draft quotes from customer photos and your own price list, paid through Stripe',
    ],
  },
  {
    id: 'hvac',
    track: 'trades',
    name: 'HVAC',
    tagline: 'Catch missed heating and cooling calls during busy days and keep your lead board clear.',
    sampleCaller: 'Caller',
    sampleBusiness: 'Example Heating & Air',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Heating & Air. I'm the AI Dispatcher, and this call may be recorded. How can we help today?",
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'Our AC is blowing warm air upstairs and the outside unit is making a humming sound.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Thanks for sharing that. Can Example Heating & Air send you a text link to add your address and a photo of your unit? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'Yes, please send the link.',
      },
    ],
    sampleLeadNote: 'Lead board: Urgent. AC blowing warm air. Text agreed. Alert sent to owner.',
    highlights: [
      'After-hours fee shown and agreed before you head out',
      'Calendar syncs with Google and Microsoft Outlook',
      'Membership plans with automatic monthly billing on Pro',
      'Review requests sent by email to every customer after the job',
    ],
  },
  {
    id: 'electrical',
    track: 'trades',
    name: 'Electrical',
    tagline: 'Take call details and panel photos without stopping work on a live job.',
    sampleCaller: 'Caller',
    sampleBusiness: 'Example Electrical',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Electrical. I'm the AI Dispatcher, and this call may be recorded. What electrical work do you need?",
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'I need a quote to install a 240-volt EV charger in my garage.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Got it. Can Example Electrical text you a link so you can send a photo of your breaker panel? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'Yes, go ahead.',
      },
    ],
    sampleLeadNote: 'Lead board: New lead. EV charger install. Text agreed. Customer photo form sent.',
    highlights: [
      'Collect breaker panel photos through a customer form link',
      'Turn customer photos into a draft quote using your own price list',
      'Show your license, insurance and years in business on one simple card',
      'Take deposits and payments through Stripe with no Servton markup',
    ],
  },
  {
    id: 'roofing',
    track: 'trades',
    name: 'Roofing & Exteriors',
    tagline: 'Keep every storm-repair inquiry organized with photos, job notes and clear follow-up.',
    sampleCaller: 'Caller',
    sampleBusiness: 'Example Roofing',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Roofing. I'm the AI Dispatcher, and this call may be recorded. What's going on with your roof?",
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'We lost some shingles last night and there is a wet spot on the ceiling.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Understood. Can Example Roofing send you a text link to share your address and photos of the spot? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'Yes.',
      },
    ],
    sampleLeadNote: 'Lead board: Urgent. Missing shingles and ceiling leak. Text agreed. Alert sent.',
    highlights: [
      'Answer calls when you are up on a roof and cannot pick up',
      'Keep job notes by voice, photo or typing in one customer history',
      'Send clear quotes and payment links by email or text (with customer permission)',
      'Export records to QuickBooks on the Pro plan',
    ],
  },
  {
    id: 'auto',
    track: 'trades',
    name: 'Auto Repair',
    tagline: 'Capture vehicle details while you are in the bay, without dropping your tools.',
    sampleCaller: 'Caller',
    sampleBusiness: 'Example Auto Shop',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Auto Shop. I'm the AI Dispatcher, and this call may be recorded. How can we help with your vehicle?",
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'My front brakes are squealing on my 2021 truck and I need them checked.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Got it. Can Example Auto Shop text you a link to confirm your vehicle details and preferred drop-off day? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Caller',
        text: 'Yes.',
      },
    ],
    sampleLeadNote: 'Lead board: New lead. Front brake check, 2021 truck. Text agreed.',
    highlights: [
      'Voicemails and missed calls turned into leads on your board',
      'Keep vehicle photos and job notes attached to each customer record',
      'Send payment links through Stripe before pickup',
      'Weekly summary of calls caught',
    ],
  },
  {
    id: 'salons',
    track: 'appointments',
    name: 'Hair Salons & Barbers',
    tagline: 'Keep inquiries organized and let clients book online while your hands are busy.',
    sampleCaller: 'Client',
    sampleBusiness: 'Example Hair Studio',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Hair Studio. I'm the AI Dispatcher, and this call may be recorded. What service are you looking for?",
        isDispatcher: true,
      },
      {
        speaker: 'Client',
        text: "I'd like to schedule a haircut this Friday afternoon if you have room.",
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Thanks. Can Example Hair Studio send you a text with our request link so we can follow up? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Client',
        text: 'Yes.',
      },
    ],
    sampleLeadNote: 'Lead board: New request. Haircut, Friday afternoon. Text agreed.',
    highlights: [
      'Online booking, confirmations and day-before reminders on Pro',
      'Waitlist to fill cancelled slots on Pro',
      'WhatsApp chat started by clients from your website or Google profile',
      'Deposits and payment links through Stripe with no Servton markup',
    ],
  },
  {
    id: 'grooming',
    track: 'appointments',
    name: 'Pet Grooming',
    tagline: 'Catch calls while bathing or grooming pets and keep appointment details tidy.',
    sampleCaller: 'Client',
    sampleBusiness: 'Example Pet Grooming',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Pet Grooming. I'm the AI Dispatcher, and this call may be recorded. How can we help today?",
        isDispatcher: true,
      },
      {
        speaker: 'Client',
        text: 'I want to book a bath and trim for my golden retriever next week.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Got it. Can Example Pet Grooming text you a link to share your dog’s breed and preferred day? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Client',
        text: 'Yes, please.',
      },
    ],
    sampleLeadNote: 'Lead board: New request. Bath and trim, golden retriever. Text agreed.',
    highlights: [
      'Calendar syncs with Google and Microsoft Outlook',
      'Online booking, confirmations and day-before reminders on Pro',
      'Waitlist to fill cancelled slots on Pro',
      'Review requests sent by email to every customer after the visit',
    ],
  },
  {
    id: 'foundation',
    track: 'appointments',
    name: 'Foundation Problems',
    tagline:
      'Catch inspection inquiries while you are on site and collect photos of cracks or settling before your visit.',
    sampleCaller: 'Homeowner',
    sampleBusiness: 'Example Foundation Inspection',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Foundation Inspection. I'm the AI Dispatcher, and this call may be recorded. What foundation issue are you noticing?",
        isDispatcher: true,
      },
      {
        speaker: 'Homeowner',
        text: 'We are seeing stair-step cracks in the exterior brick and two doors are sticking.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Got it. Can Example Foundation Inspection send you a text link to share your address and photos of the cracks? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Homeowner',
        text: 'Yes, please send the link.',
      },
    ],
    sampleLeadNote:
      'Lead board: New evaluation request. Brick cracks and sticking doors. Text agreed. Photo form sent.',
    highlights: [
      'Customer form with photo upload for exterior cracks and interior settling',
      'Online booking, confirmations and day-before reminders on Pro',
      'Keep inspection notes by voice, photo or typing in one customer history',
      'Review requests sent by email to every customer after the visit',
    ],
  },
  {
    id: 'roofing-evaluation',
    track: 'appointments',
    name: 'Free Roofing Evaluation',
    tagline:
      'Capture roof evaluation requests while you are on a ladder and keep every inspection slot organized.',
    sampleCaller: 'Homeowner',
    sampleBusiness: 'Example Roofing Evaluation',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Roofing Evaluation. I'm the AI Dispatcher, and this call may be recorded. How can we help with your roof?",
        isDispatcher: true,
      },
      {
        speaker: 'Homeowner',
        text: 'I want to set up a free roofing evaluation after last week’s hail storm.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Thanks for calling. Can Example Roofing Evaluation send you a text link to confirm your address and share any roof photos? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Homeowner',
        text: 'Yes.',
      },
    ],
    sampleLeadNote:
      'Lead board: New request. Free roofing evaluation after storm. Text agreed. Ready to schedule.',
    highlights: [
      'Answer new callers when you are on a roof and cannot pick up',
      'Online booking, confirmations and day-before reminders on Pro',
      'Turn inspection photos into draft quotes using your own price list',
      'Calendar syncs with Google and Microsoft Outlook',
    ],
  },
  {
    id: 'window-inspections',
    track: 'appointments',
    name: 'Free Window Inspections',
    tagline:
      'Catch window inspection calls while you are measuring or installing and collect window photos ahead of the visit.',
    sampleCaller: 'Homeowner',
    sampleBusiness: 'Example Window Inspection',
    sampleExchange: [
      {
        speaker: 'AI Dispatcher (on the call)',
        text: "Hi, you've reached Example Window Inspection. I'm the AI Dispatcher, and this call may be recorded. How can we help with your windows?",
        isDispatcher: true,
      },
      {
        speaker: 'Homeowner',
        text: 'We have drafts and condensation between the glass on a few upstairs windows and want a free window inspection.',
      },
      {
        speaker: 'AI Dispatcher',
        text: 'Got it. Can Example Window Inspection send you a text link to confirm your address and share a couple of photos? Message and data rates may apply, and you can reply STOP at any time.',
        isDispatcher: true,
      },
      {
        speaker: 'Homeowner',
        text: 'Yes, go ahead.',
      },
    ],
    sampleLeadNote:
      'Lead board: New request. Free window inspection, drafts and fogged glass. Text agreed.',
    highlights: [
      'Customer form with photo upload for fogged, cracked or drafty windows',
      'Online booking, confirmations and day-before reminders on Pro',
      'Keep measurement notes and photos attached to each customer record',
      'Review requests sent by email to every customer after the visit',
    ],
  },
];

export const problemCards = [
  {
    title: 'Callers move on',
    body: 'When nobody answers, many people call the next business on the list.',
  },
  {
    title: 'Evenings are too late',
    body: 'By the time you finish work and call back, the job may be gone.',
  },
  {
    title: 'Details get lost',
    body: 'Names, addresses and photos end up in calls, texts and sticky notes.',
  },
];

export const howItWorksSteps = [
  {
    step: '1',
    title: 'You miss a call',
    description:
      "Your phone rings as normal. If you can't answer, the call forwards to your Servton number.",
  },
  {
    step: '2',
    title: 'The AI Dispatcher answers',
    description:
      "It greets new callers in your business name, asks what they need and asks if they'd like a text link.",
  },
  {
    step: '3',
    title: 'The lead lands on your board',
    description:
      'You get an alert with the details. Urgent leads alert you again until you look.',
  },
  {
    step: '4',
    title: 'Quote and get paid',
    description:
      "Turn a customer's photo into a draft quote from your own price list. Check it, send it and take payment through Stripe.",
  },
  {
    step: '5',
    title: 'Ask for a review',
    description: 'After the job, every customer gets an email with your Google review link.',
  },
];

export const messagingRails = [
  {
    id: 'text',
    title: 'Text messages',
    description:
      'Job links, quotes, reminders and arrival updates, for customers who agree to texts.',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    description: 'Customers can start a chat with you from your website or Google profile.',
  },
  {
    id: 'email',
    title: 'Email',
    description: 'Quotes, invoices, receipts and review requests.',
  },
];

export interface PricingPlan {
  id: 'starter' | 'pro';
  name: string;
  monthlyPrice: number;
  tagline: string;
  cta: string;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 45,
    tagline: 'For solo owners who want to stop missing jobs.',
    cta: 'Start free trial',
    features: [
      'AI Dispatcher answers new callers you miss',
      'Your own Servton number for calls and texts',
      'Voicemails turned into leads',
      'Lead board and customer history',
      'Customer form with photo upload',
      'Alerts that repeat for urgent leads',
      'After-hours fee shown and agreed before you go out',
      'Price list, plus 10 photo-to-quote drafts a month',
      'Deposits and payment links through Stripe',
      'Calendar that syncs with Google and Outlook',
      'Job notes by voice, photo or typing, with photos kept for 12 months',
      'WhatsApp chat',
      'Google profile sync and review requests by email',
      'Weekly summary of calls caught',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 119,
    tagline: 'For growing shops that want repeat income and online booking.',
    cta: 'Start free trial',
    features: [
      'Everything in Starter',
      'Membership plans with automatic monthly billing',
      'Members can update their card or cancel online',
      'Online booking, confirmations and day-before reminders',
      'Waitlist to fill cancelled slots',
      'AI Dispatcher replies to customer questions by text and web chat',
      'Draft replies to Google reviews, for you to approve',
      'QuickBooks export',
      'Photo-to-quote drafts with no fixed monthly limit',
      'Photos and voice notes kept for 3 years',
      'Referral credits',
    ],
  },
];

export const faqs = [
  {
    q: 'Do I have to change my phone number?',
    a: 'No. You keep your number and forward the calls you miss. Servton also gives you a number, which it uses for calls and texts. On iPhone, you set up forwarding by hand and we guide you.',
  },
  {
    q: 'Does the AI Dispatcher quote prices or book jobs?',
    a: "No. It takes the caller's details and passes them to you. You decide the price and the time.",
  },
  {
    q: 'Will Servton text my customers without asking?',
    a: 'No. The AI Dispatcher asks first, and sends a text only if the caller says yes. They can reply STOP at any time.',
  },
  {
    q: 'When does texting start?',
    a: 'Mobile carriers must approve your business first. This can take several weeks. Call answering and app alerts can work while you wait.',
  },
  {
    q: 'Does Servton take a cut of my payments?',
    a: "No. Stripe's standard fees apply, and Servton adds no markup. The money goes to your own Stripe account.",
  },
  {
    q: 'How do you handle my license and insurance details?',
    a: 'We show what you give us, marked "As stated by the business owner". We do not verify it.',
  },
  {
    q: 'Can I cancel any time?',
    a: 'Yes. There are no setup fees or long contracts. Your plan stays active until the end of the month you paid for.',
  },
];
