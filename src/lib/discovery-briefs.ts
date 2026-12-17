export type DiscoveryIcon =
  | 'calendar'
  | 'clock'
  | 'credit-card'
  | 'file-text'
  | 'globe'
  | 'heart-handshake'
  | 'megaphone'
  | 'package'
  | 'printer'
  | 'route'
  | 'shield'
  | 'shopping-cart'
  | 'truck'
  | 'users'

export type DiscoveryQuestion = {
  id: string
  label: string
  placeholder: string
  helper?: string
  suggestedAnswer?: string
  options?: string[]
  choiceMode?: 'single' | 'multiple'
  multiline?: boolean
}

export type DiscoveryQuestionGroup = {
  id: string
  title: string
  summary: string
  icon: DiscoveryIcon
  questions: DiscoveryQuestion[]
}

export type DiscoveryPhaseCard = {
  title: string
  description: string
}

export type DiscoveryBrief = {
  slug: string
  title: string
  metadataTitle: string
  metadataDescription: string
  intro: string
  brandLabel: string
  brandSubtext: string
  benchmarkTitle: string
  benchmarkDescription: string
  benchmarkIcon: DiscoveryIcon
  benchmarkItems: string[]
  phaseCards: DiscoveryPhaseCard[]
  questionGroups: DiscoveryQuestionGroup[]
  handoffTitle: string
  handoffDescription: string
  preparedFor: string
  downloadFileName: string
}

const printServicesBrief: DiscoveryBrief = {
  slug: 'print-services',
  title: 'Print & Branding Website Discovery Brief',
  metadataTitle: 'Print & Branding Website Discovery Brief',
  metadataDescription:
    'A Highbee discovery brief for planning a local print and branding website with product ordering and social media support.',
  intro:
    'These questions help us understand the brand, products, ordering flow, delivery process, payment needs, and social media direction before we plan the website properly.',
  brandLabel: 'Highbee',
  brandSubtext: 'Website and social media discovery',
  benchmarkTitle: 'What "Printivo-like" means here',
  benchmarkDescription:
    'We are not copying another brand. We are using the benchmark to understand the level of clarity customers expect from a serious print business online.',
  benchmarkIcon: 'printer',
  benchmarkItems: [
    'Product categories with clear starting points',
    'Product details for materials, sizes, finishing, and quantity',
    'Quote/order paths that match how the team already works',
    'Delivery, payment, support, and refund expectations',
    'Social proof, gallery work, testimonials, and launch content',
  ],
  phaseCards: [
    {
      title: 'Launch Foundation',
      description:
        'Brand story, product catalogue, enquiry/order paths, contact channels, and clear delivery expectations.',
    },
    {
      title: 'Online Ordering',
      description:
        'File uploads, quote requests, product options, payment readiness, order status, and customer support flow.',
    },
    {
      title: 'Growth Support',
      description:
        'Social media structure, content calendar, launch campaign, testimonials, analytics, and future marketplace ideas.',
    },
  ],
  questionGroups: [
    {
      id: 'brand',
      title: 'Brand Basics',
      summary: 'Help us understand who the business is before we shape the website.',
      icon: 'shield',
      questions: [
        {
          id: 'business-name-location',
          label: 'What is the business name, location, and current service area?',
          placeholder: 'Example: Brand name, city, office/shop address, areas served',
        },
        {
          id: 'brand-story',
          label: 'How would you describe the business in a few sentences?',
          placeholder: 'What you do, who you serve, and why customers choose you',
          multiline: true,
        },
        {
          id: 'brand-assets',
          label: 'Do you already have a logo, colors, brand guide, photos, or sample designs?',
          placeholder: 'Mention what exists and what still needs to be created',
          multiline: true,
        },
        {
          id: 'brand-tone',
          label: 'What tone should the brand have online?',
          placeholder: 'Professional, friendly, premium, affordable, bold, corporate, etc.',
        },
      ],
    },
    {
      id: 'products',
      title: 'Products & Services',
      summary: 'Define what customers should be able to browse, request, and order.',
      icon: 'package',
      questions: [
        {
          id: 'service-list',
          label: 'What print, branding, and design services do you offer?',
          placeholder: 'Business cards, flyers, banners, mugs, shirts, stickers, packaging, etc.',
          multiline: true,
        },
        {
          id: 'best-sellers',
          label: 'Which products sell fastest or should appear first on the website?',
          placeholder: 'List 5-10 priority products if possible',
          multiline: true,
        },
        {
          id: 'product-options',
          label: 'What options matter for each product?',
          placeholder: 'Sizes, materials, finishing, colors, print sides, lamination, quantity ranges',
          multiline: true,
        },
        {
          id: 'minimums-design',
          label: 'Do you have minimum order quantities or paid design assistance?',
          placeholder: 'Example: minimum 100 pieces, design fee, free template, custom quote',
        },
      ],
    },
    {
      id: 'customers',
      title: 'Customers',
      summary: 'Clarify the audience so the content and social posts speak to the right people.',
      icon: 'users',
      questions: [
        {
          id: 'target-customers',
          label: 'Who are your main customers?',
          placeholder: 'Small businesses, schools, churches, event planners, fashion brands, etc.',
          multiline: true,
        },
        {
          id: 'customer-problems',
          label: 'What problems do customers usually need you to solve?',
          placeholder: 'Urgent delivery, clean design, affordable bulk print, packaging help, etc.',
          multiline: true,
        },
        {
          id: 'competitors',
          label: 'Which local competitors or online print brands should we be aware of?',
          placeholder: 'Names, links, or what customers compare you against',
          multiline: true,
        },
        {
          id: 'trust-proof',
          label: 'What proof can we show that customers can trust the business?',
          placeholder: 'Reviews, years in business, major clients, photos, videos, press, guarantees',
          multiline: true,
        },
      ],
    },
    {
      id: 'ordering',
      title: 'Ordering Flow',
      summary: 'Choose the simplest online path that matches how the business already works.',
      icon: 'shopping-cart',
      questions: [
        {
          id: 'preferred-flow',
          label: 'How should customers start an order online?',
          placeholder: 'Buy directly, request a quote, WhatsApp first, upload design, or book a call',
          multiline: true,
        },
        {
          id: 'upload-design',
          label: 'Should customers upload their own design files?',
          placeholder: 'Yes/no, accepted formats, file size concerns, approval process',
          multiline: true,
        },
        {
          id: 'request-design',
          label: 'Should customers be able to request design help from your team?',
          placeholder: 'Design request details, fee, turnaround, review/approval steps',
          multiline: true,
        },
        {
          id: 'order-tracking',
          label: 'Do customers need order status updates or tracking?',
          placeholder: 'Manual WhatsApp updates, email/SMS updates, account dashboard, order number',
        },
      ],
    },
    {
      id: 'pricing',
      title: 'Pricing & Payments',
      summary: 'Set expectations for quotes, checkout, deposits, taxes, and refunds.',
      icon: 'credit-card',
      questions: [
        {
          id: 'pricing-model',
          label: 'Do products have fixed prices, quote-based prices, or both?',
          placeholder: 'Mention products that can show prices and products that need custom quotes',
          multiline: true,
        },
        {
          id: 'payment-methods',
          label: 'What payment methods should customers use?',
          placeholder: 'Bank transfer, card, Paystack, Flutterwave, cash, POS, payment on pickup',
        },
        {
          id: 'deposits',
          label: 'Do customers pay full price upfront or a deposit?',
          placeholder: 'Example: 70% deposit before production, balance before delivery',
        },
        {
          id: 'tax-refunds',
          label: 'Are VAT, delivery fees, refunds, or cancellation rules already defined?',
          placeholder: 'Share what applies today or what needs to be decided',
          multiline: true,
        },
      ],
    },
    {
      id: 'delivery',
      title: 'Delivery & Support',
      summary: 'Make the fulfilment promise clear before customers place orders.',
      icon: 'truck',
      questions: [
        {
          id: 'delivery-areas',
          label: 'Where do you deliver, and where can customers pick up orders?',
          placeholder: 'Local pickup, citywide delivery, interstate delivery, courier partners',
          multiline: true,
        },
        {
          id: 'turnaround',
          label: 'What is the usual turnaround time for common products?',
          placeholder: 'Example: 24 hours, 3-5 working days, depends on quantity',
          multiline: true,
        },
        {
          id: 'support-channels',
          label: 'Which support channels should appear on the website?',
          placeholder: 'Phone, WhatsApp, email, Instagram DM, physical office address, office hours',
          multiline: true,
        },
        {
          id: 'complaints',
          label: 'How do you handle damaged, delayed, or incorrect orders?',
          placeholder: 'Replacement, refund, reprint, escalation contact, proof needed',
          multiline: true,
        },
      ],
    },
    {
      id: 'website',
      title: 'Website Content',
      summary: 'Decide the pages and content needed for a confident first launch.',
      icon: 'globe',
      questions: [
        {
          id: 'required-pages',
          label: 'Which pages should the website include?',
          placeholder: 'Home, products, product details, about, contact, FAQs, gallery, policies',
          multiline: true,
        },
        {
          id: 'product-categories',
          label: 'How should products be grouped?',
          placeholder: 'Cards, flyers, banners, clothing, packaging, corporate gifts, event prints',
          multiline: true,
        },
        {
          id: 'gallery',
          label: 'Do you have photos or videos of finished work we can use?',
          placeholder: 'Product shots, shop photos, client deliveries, before/after design work',
          multiline: true,
        },
        {
          id: 'legal-pages',
          label: 'Do you already have policies for privacy, terms, delivery, returns, or artwork files?',
          placeholder: 'Mention existing documents or what needs to be written',
          multiline: true,
        },
      ],
    },
    {
      id: 'social',
      title: 'Social Media',
      summary: 'Plan the management work so content supports the website launch.',
      icon: 'megaphone',
      questions: [
        {
          id: 'handles',
          label: 'What social media accounts exist today?',
          placeholder: 'Instagram, Facebook, TikTok, LinkedIn, X, WhatsApp catalog links',
          multiline: true,
        },
        {
          id: 'platforms',
          label: 'Which platforms should we manage or prioritize?',
          placeholder: 'Mention primary and secondary platforms',
        },
        {
          id: 'content-style',
          label: 'What kind of content should the brand post?',
          placeholder: 'Product showcases, customer work, promos, educational posts, reels, stories',
          multiline: true,
        },
        {
          id: 'content-process',
          label: 'How should content approvals, posting frequency, and ad budget work?',
          placeholder: 'Who approves, weekly/monthly cadence, paid ads budget, reporting needs',
          multiline: true,
        },
      ],
    },
    {
      id: 'operations',
      title: 'Operations',
      summary: 'Identify who will own updates, enquiries, approvals, and admin access.',
      icon: 'file-text',
      questions: [
        {
          id: 'product-owner',
          label: 'Who will update products, prices, and availability?',
          placeholder: 'Owner, manager, sales team, designer, or Highbee support',
        },
        {
          id: 'enquiries-owner',
          label: 'Who should receive website enquiries and order notifications?',
          placeholder: 'Names, roles, email addresses, WhatsApp numbers',
          multiline: true,
        },
        {
          id: 'admin-users',
          label: 'Who needs admin access to the website?',
          placeholder: 'Owner, sales, social media manager, designer, accountant',
          multiline: true,
        },
        {
          id: 'integrations',
          label: 'What tools should the website connect with?',
          placeholder: 'WhatsApp, payment gateway, email, Google Analytics, Meta Pixel, CRM',
          multiline: true,
        },
      ],
    },
    {
      id: 'timeline',
      title: 'Timeline',
      summary: 'Keep the first launch focused, realistic, and useful.',
      icon: 'clock',
      questions: [
        {
          id: 'launch-date',
          label: 'Is there a target launch date or important event deadline?',
          placeholder: 'Date, event, campaign, or reason for urgency',
        },
        {
          id: 'priority-features',
          label: 'What must be ready for version 1?',
          placeholder: 'Product catalog, quote form, WhatsApp ordering, payments, social setup',
          multiline: true,
        },
        {
          id: 'budget-range',
          label: 'Is there a budget range or preferred payment schedule?',
          placeholder: 'A rough range helps us recommend the right phased approach',
        },
        {
          id: 'decision-makers',
          label: 'Who needs to review and approve the project?',
          placeholder: 'Names, roles, and how decisions are made',
          multiline: true,
        },
      ],
    },
  ],
  handoffTitle: 'Send these answers back to Highbee when ready.',
  handoffDescription:
    'Once we have this context, we can shape a practical website and social media plan that fits the business instead of guessing from the outside.',
  preparedFor: 'Highbee',
  downloadFileName: 'print-branding-website-discovery-handoff.md',
}

const localBusinessBrief: DiscoveryBrief = {
  slug: 'local-business',
  title: 'Local Business Website Discovery Brief',
  metadataTitle: 'Local Business Website Discovery Brief',
  metadataDescription:
    'A Highbee discovery brief for planning a practical website, marketing flow, and online operations for a local business.',
  intro:
    'These questions help us understand the business, customers, offers, operations, and marketing needs before we recommend the right website or online workflow.',
  brandLabel: 'Highbee',
  brandSubtext: 'Local business discovery',
  benchmarkTitle: 'What a strong local business website should clarify',
  benchmarkDescription:
    'The goal is not to overbuild. The goal is to make the business easier to trust, contact, buy from, book with, or visit online.',
  benchmarkIcon: 'heart-handshake',
  benchmarkItems: [
    'A clear offer and reason to choose the business',
    'Simple conversion paths for enquiries, bookings, orders, or visits',
    'Trust proof through reviews, photos, work samples, and customer stories',
    'Practical contact, support, fulfilment, and payment expectations',
    'A social media plan that supports sales instead of posting randomly',
  ],
  phaseCards: [
    {
      title: 'Clarity First',
      description:
        'Define the offer, audience, proof, service area, and the fastest path from interest to enquiry.',
    },
    {
      title: 'Conversion Flow',
      description:
        'Choose the right first version: WhatsApp leads, booking, quote requests, ecommerce, content, or a hybrid.',
    },
    {
      title: 'Growth System',
      description:
        'Connect social content, search visibility, follow-up, analytics, and repeatable operations.',
    },
  ],
  questionGroups: [
    {
      id: 'brand',
      title: 'Brand Basics',
      summary: 'Understand the business identity, location, tone, and existing assets.',
      icon: 'shield',
      questions: [
        {
          id: 'business-name-location',
          label: 'What is the business name, location, and service area?',
          placeholder: 'Name, city, physical address if relevant, and places served',
        },
        {
          id: 'business-summary',
          label: 'What does the business do in simple words?',
          placeholder: 'A short explanation of the main offer and who it helps',
          multiline: true,
        },
        {
          id: 'brand-assets',
          label: 'What brand assets already exist?',
          placeholder: 'Logo, colors, photos, videos, product images, menu, brochures, documents',
          multiline: true,
        },
        {
          id: 'brand-tone',
          label: 'How should the business sound online?',
          placeholder: 'Friendly, premium, practical, expert, playful, corporate, community-focused',
        },
      ],
    },
    {
      id: 'customers',
      title: 'Customers',
      summary: 'Define who the website and social content need to persuade.',
      icon: 'users',
      questions: [
        {
          id: 'target-customers',
          label: 'Who are the main customers?',
          placeholder: 'Individuals, families, students, businesses, event planners, homeowners, etc.',
          multiline: true,
        },
        {
          id: 'customer-needs',
          label: 'What do customers usually need help with?',
          placeholder: 'Urgent need, better price, convenience, quality, trust, expert guidance',
          multiline: true,
        },
        {
          id: 'buying-triggers',
          label: 'What makes someone contact or buy from the business?',
          placeholder: 'Price, speed, location, reviews, portfolio, referrals, availability, guarantee',
          multiline: true,
        },
        {
          id: 'competitors',
          label: 'Which competitors or alternatives should we understand?',
          placeholder: 'Names, links, social handles, or what customers compare against',
          multiline: true,
        },
      ],
    },
    {
      id: 'offers',
      title: 'Offers',
      summary: 'List the products, services, packages, and priorities for version 1.',
      icon: 'package',
      questions: [
        {
          id: 'service-list',
          label: 'What products or services should the website show?',
          placeholder: 'List everything important, then mark the most profitable or popular offers',
          multiline: true,
        },
        {
          id: 'top-priorities',
          label: 'Which offers should appear first?',
          placeholder: 'Top 3-5 services/products the business wants to sell more of',
          multiline: true,
        },
        {
          id: 'offer-details',
          label: 'What details matter before a customer decides?',
          placeholder: 'Sizes, prices, duration, location, requirements, add-ons, packages, availability',
          multiline: true,
        },
        {
          id: 'custom-requests',
          label: 'Does the business handle custom requests?',
          placeholder: 'What customers can request, what needs a quote, and what is not offered',
          multiline: true,
        },
      ],
    },
    {
      id: 'conversion',
      title: 'Conversion Flow',
      summary: 'Choose the simplest online path that fits how the business sells today.',
      icon: 'route',
      questions: [
        {
          id: 'primary-action',
          label: 'What should visitors do first?',
          placeholder: 'Call, WhatsApp, book, request a quote, place an order, visit, subscribe',
        },
        {
          id: 'current-sales-flow',
          label: 'How does a customer currently buy, book, or enquire offline?',
          placeholder: 'Explain the normal steps from first contact to payment or delivery',
          multiline: true,
        },
        {
          id: 'online-flow',
          label: 'What should the online flow look like for version 1?',
          placeholder: 'Simple contact form, WhatsApp button, booking form, checkout, quote request',
          multiline: true,
        },
        {
          id: 'follow-up',
          label: 'Who follows up with leads, bookings, or orders?',
          placeholder: 'Name/role, WhatsApp number, email, response time, handover process',
          multiline: true,
        },
      ],
    },
    {
      id: 'pricing-payment',
      title: 'Pricing & Payment',
      summary: 'Clarify what can be shown publicly and what needs manual confirmation.',
      icon: 'credit-card',
      questions: [
        {
          id: 'pricing-visibility',
          label: 'Should prices be shown on the website?',
          placeholder: 'Show all prices, show starting prices, hide prices, or quote-based only',
        },
        {
          id: 'payment-methods',
          label: 'How do customers pay today?',
          placeholder: 'Cash, bank transfer, POS, card, Paystack, Flutterwave, wallet, invoice',
          multiline: true,
        },
        {
          id: 'deposit-rules',
          label: 'Are deposits, part payments, or balances required?',
          placeholder: 'Example: 50% deposit before work starts, balance on delivery',
          multiline: true,
        },
        {
          id: 'refunds-cancellations',
          label: 'Are refund, cancellation, or rescheduling rules already defined?',
          placeholder: 'Share existing rules or say what still needs to be decided',
          multiline: true,
        },
      ],
    },
    {
      id: 'fulfilment',
      title: 'Fulfilment & Support',
      summary: 'Make the delivery, visit, booking, or service promise clear.',
      icon: 'truck',
      questions: [
        {
          id: 'service-delivery',
          label: 'How is the product or service delivered?',
          placeholder: 'In-store, home service, delivery, pickup, online session, appointment',
          multiline: true,
        },
        {
          id: 'turnaround',
          label: 'What timeline should customers expect?',
          placeholder: 'Same day, 24 hours, 3-5 days, weekly, depends on project size',
          multiline: true,
        },
        {
          id: 'support-channels',
          label: 'Which contact and support channels should be public?',
          placeholder: 'Phone, WhatsApp, email, Instagram, physical address, business hours',
          multiline: true,
        },
        {
          id: 'issues',
          label: 'How should complaints or issues be handled?',
          placeholder: 'Who receives them, response time, replacement/refund policy, escalation',
          multiline: true,
        },
      ],
    },
    {
      id: 'content',
      title: 'Website Content',
      summary: 'Gather the pages, photos, proof, and policies needed to launch with confidence.',
      icon: 'globe',
      questions: [
        {
          id: 'required-pages',
          label: 'Which pages should the website include?',
          placeholder: 'Home, services, about, contact, booking/order page, FAQs, gallery, policies',
          multiline: true,
        },
        {
          id: 'proof',
          label: 'What proof can we show to build trust?',
          placeholder: 'Reviews, client logos, project photos, before/after, certifications, awards',
          multiline: true,
        },
        {
          id: 'faqs',
          label: 'What questions do customers ask often?',
          placeholder: 'List the common questions and simple answers if available',
          multiline: true,
        },
        {
          id: 'policies',
          label: 'What policies or legal pages are needed?',
          placeholder: 'Privacy, terms, delivery, returns, booking, cancellation, warranty',
          multiline: true,
        },
      ],
    },
    {
      id: 'social',
      title: 'Social Media',
      summary: 'Plan a content system that supports discovery, trust, and sales.',
      icon: 'megaphone',
      questions: [
        {
          id: 'current-handles',
          label: 'What social accounts exist today?',
          placeholder: 'Instagram, Facebook, TikTok, LinkedIn, X, Google Business Profile',
          multiline: true,
        },
        {
          id: 'platforms',
          label: 'Which platforms should be prioritized?',
          placeholder: 'Primary platform, secondary platform, and any platform to avoid',
        },
        {
          id: 'content-style',
          label: 'What content should the business post?',
          placeholder: 'Work samples, offers, educational tips, testimonials, behind the scenes, reels',
          multiline: true,
        },
        {
          id: 'approval-reporting',
          label: 'How should approvals, posting frequency, ads, and reporting work?',
          placeholder: 'Who approves, cadence, monthly ad budget, metrics the owner cares about',
          multiline: true,
        },
      ],
    },
    {
      id: 'operations',
      title: 'Operations',
      summary: 'Identify who owns updates, access, notifications, and future changes.',
      icon: 'file-text',
      questions: [
        {
          id: 'content-owner',
          label: 'Who will update content, prices, products, or availability?',
          placeholder: 'Owner, manager, sales team, Highbee, or another staff member',
        },
        {
          id: 'admin-users',
          label: 'Who needs website admin access?',
          placeholder: 'Names/roles and what they should be allowed to manage',
          multiline: true,
        },
        {
          id: 'notifications',
          label: 'Where should website notifications go?',
          placeholder: 'Email addresses, WhatsApp numbers, CRM, spreadsheet, dashboard',
          multiline: true,
        },
        {
          id: 'integrations',
          label: 'What tools should the website connect with?',
          placeholder: 'WhatsApp, payment gateway, Google Analytics, Meta Pixel, email, CRM',
          multiline: true,
        },
      ],
    },
    {
      id: 'timeline',
      title: 'Timeline',
      summary: 'Set a realistic first launch and understand approval needs.',
      icon: 'calendar',
      questions: [
        {
          id: 'launch-date',
          label: 'Is there a target launch date or event deadline?',
          placeholder: 'Date, campaign, season, opening, promo, or reason for urgency',
        },
        {
          id: 'must-haves',
          label: 'What must be included in version 1?',
          placeholder: 'The smallest set of features needed to launch usefully',
          multiline: true,
        },
        {
          id: 'later-features',
          label: 'What can wait until after launch?',
          placeholder: 'Nice-to-have ideas, advanced automation, ecommerce, dashboard, ads',
          multiline: true,
        },
        {
          id: 'decision-makers',
          label: 'Who reviews and approves the project?',
          placeholder: 'Names, roles, approval process, and how feedback should be shared',
          multiline: true,
        },
      ],
    },
  ],
  handoffTitle: 'Send these answers back to Highbee when ready.',
  handoffDescription:
    'Once we have this context, we can recommend the simplest useful website and marketing plan for the business.',
  preparedFor: 'Highbee',
  downloadFileName: 'local-business-discovery-handoff.md',
}

const localBusinessAutomationBrief: DiscoveryBrief = {
  slug: 'local-business-automation',
  title: 'Local Business Automation Discovery Brief',
  metadataTitle: 'Local Business Automation Discovery Brief',
  metadataDescription:
    'A Highbee discovery brief for local businesses choosing the workflows, tools, automations, and proposal scope that fit their operations.',
  intro:
    'Choose the options that match how the business works today. The goal is to find the first automation that saves time, reduces missed leads, and gives Highbee enough context to prepare a 48-hour proposal.',
  brandLabel: 'Highbee',
  brandSubtext: 'Automation discovery',
  benchmarkTitle: 'What a useful local business automation should clarify',
  benchmarkDescription:
    'Good automation does not start with tools. It starts with the repeated manual step that costs the business time, money, or customer trust.',
  benchmarkIcon: 'route',
  benchmarkItems: [
    'One clear trigger such as a form, message, order, booking, payment, or delivery update',
    'A simple record of every lead, quote, order, booking, or customer request',
    'Fast internal notifications so the right person can follow up',
    'Customer messages that set clear expectations without sounding robotic',
    'A handoff plan that the owner and staff can actually maintain',
  ],
  phaseCards: [
    {
      title: 'Pick The Workflow',
      description:
        'Identify the business type, current bottlenecks, and the first workflow worth automating.',
    },
    {
      title: 'Map The Tools',
      description:
        'Choose the channels, forms, spreadsheets, payments, calendar, files, and AI integrations involved.',
    },
    {
      title: 'Prepare The Proposal',
      description:
        'Confirm budget, timeline, owners, approvals, and what should be included in the 48-hour proposal.',
    },
  ],
  questionGroups: [
    {
      id: 'contact-submit',
      title: 'Contact & Proposal Owner',
      summary: 'Capture who Highbee should follow up with after the discovery is submitted.',
      icon: 'users',
      questions: [
        {
          id: 'contact-name',
          label: 'Your name and role',
          placeholder: 'Example: Ibrahim, owner / operations manager / marketing lead',
        },
        {
          id: 'contact-email',
          label: 'Email for the proposal',
          placeholder: 'name@example.com',
        },
        {
          id: 'contact-whatsapp',
          label: 'WhatsApp or phone number',
          placeholder: 'Include country code if possible',
        },
        {
          id: 'preferred-contact-method',
          label: 'Best way to follow up',
          placeholder: 'Choose one option or type another preference',
          options: ['Email', 'WhatsApp', 'Phone call', 'Any is fine'],
          choiceMode: 'single',
        },
      ],
    },
    {
      id: 'business-fit',
      title: 'Business Fit',
      summary: 'Start with the type of business and the main customer path.',
      icon: 'shield',
      questions: [
        {
          id: 'business-type',
          label: 'Which type of local business is this?',
          placeholder: 'Choose one or more options, or type a better description',
          helper: 'Pick every option that fits. This helps the agent choose examples and workflows that match the business.',
          options: [
            'Print / branding',
            'Restaurant / food vendor',
            'Beauty / wellness',
            'School / training center',
            'Event vendor',
            'Real estate',
            'Professional service',
            'Repair / logistics',
            'Retail / ecommerce',
            'Other local service',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'business-name-location',
          label: 'Business name, location, and service area',
          placeholder: 'Name, city, physical address if useful, and areas served',
        },
        {
          id: 'target-customers',
          label: 'Who are the main customers?',
          placeholder: 'Walk-in customers, local families, small businesses, schools, event planners, online buyers',
          multiline: true,
        },
        {
          id: 'service-list',
          label: 'What products or services should the automation support?',
          placeholder: 'List the offers, packages, bookings, orders, or requests that matter most',
          multiline: true,
        },
      ],
    },
    {
      id: 'workflow-choice',
      title: 'Workflow Choice',
      summary: 'Choose the manual work that should be cleaned up first.',
      icon: 'route',
      questions: [
        {
          id: 'current-bottlenecks',
          label: 'What is slowing the business down today?',
          placeholder: 'Choose all that apply, then add any details',
          options: [
            'Missed leads',
            'Slow replies',
            'Manual quotes',
            'Booking reminders',
            'Payment follow-up',
            'Scattered records',
            'Review requests',
            'Social approval',
            'Delivery updates',
            'Customer support FAQs',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'primary-workflow',
          label: 'Which workflow should Highbee automate first?',
          placeholder: 'Choose the best first workflow',
          helper: 'Start with the workflow that would save the most time or prevent the most missed money.',
          options: [
            'Lead capture',
            'Quote/order request',
            'Booking request',
            'Payment/deposit follow-up',
            'Review/testimonial request',
            'Social media approval',
            'Customer support triage',
            'Website + automation bundle',
            'Not sure yet',
          ],
          choiceMode: 'single',
        },
        {
          id: 'current-sales-flow',
          label: 'How does this workflow happen manually right now?',
          placeholder: 'Example: customer DMs on Instagram, staff replies on WhatsApp, owner quotes, customer pays by transfer',
          multiline: true,
        },
        {
          id: 'must-haves',
          label: 'What must the first automation accomplish?',
          placeholder: 'Example: capture the lead, notify the owner, save it to Sheets, send a polite confirmation',
          multiline: true,
        },
      ],
    },
    {
      id: 'tools-channels',
      title: 'Tools & Channels',
      summary: 'Select the current tools so the automation fits the business instead of forcing a new process.',
      icon: 'globe',
      questions: [
        {
          id: 'tools-used',
          label: 'Which tools or channels does the business use today?',
          placeholder: 'Choose all that apply, then add links or details if useful',
          options: [
            'WhatsApp',
            'Instagram',
            'Facebook',
            'Google Sheets',
            'Google Drive',
            'Google Calendar',
            'Gmail / email',
            'Paystack',
            'Flutterwave',
            'Bank transfer',
            'Existing website',
            'Slack',
            'Notion',
            'Airtable',
            'Zapier / Make',
            'CRM',
            'POS',
            'Other client-owned tool',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'notification-destinations',
          label: 'Where should new leads, orders, or bookings go?',
          placeholder: 'Choose destinations and add names, emails, numbers, or sheet links later',
          options: [
            'Owner email',
            'Staff email',
            'WhatsApp contact',
            'Google Sheet',
            'Supabase dashboard',
            'Google Calendar',
            'Google Drive folder',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'ai-integration-fit',
          label: 'Where should AI help, if anywhere?',
          placeholder: 'Choose useful AI steps or type no AI for now',
          helper:
            'AI should support judgement-heavy work like summarizing enquiries, drafting replies, and classifying requests. It should not silently make final business promises.',
          options: [
            'Summarize enquiries',
            'Classify lead type',
            'Draft customer replies',
            'Prepare quote notes',
            'FAQ triage',
            'Social caption drafts',
            'No AI for version 1',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'tech-constraints',
          label: 'Preferred stack, tools, accounts, or access notes?',
          placeholder:
            'Example: client already uses WordPress, Shopify, Wix, Google Workspace, Slack, Notion, Airtable, Zapier/Make, HubSpot, Supabase, or a custom app. Note who owns accounts and ongoing costs.',
          suggestedAnswer:
            'We already use [list tools here]. We can provide access to the accounts we own, and we understand paid tools, API usage, or monthly software costs should be confirmed before implementation.',
          multiline: true,
        },
      ],
    },
    {
      id: 'payments-followup',
      title: 'Payments & Follow-Up',
      summary: 'Clarify whether the automation touches money, reminders, or customer confirmations.',
      icon: 'credit-card',
      questions: [
        {
          id: 'payment-methods',
          label: 'How do customers pay today?',
          placeholder: 'Choose all that apply, then add rules or preferred provider',
          options: [
            'Bank transfer',
            'Cash',
            'POS',
            'Paystack',
            'Flutterwave',
            'Invoice',
            'Deposit first',
            'Full payment upfront',
            'Balance after delivery',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'payment-automation',
          label: 'What payment-related automation is needed?',
          placeholder: 'Choose what should happen automatically',
          options: [
            'Send payment link',
            'Send deposit reminder',
            'Send balance reminder',
            'Record payment proof',
            'Notify owner after payment',
            'No payment automation yet',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'customer-confirmations',
          label: 'What should customers receive automatically?',
          placeholder: 'Choose useful customer updates',
          options: [
            'Lead received confirmation',
            'Quote request confirmation',
            'Booking confirmation',
            'Payment received message',
            'Delivery / pickup update',
            'Review request after completion',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'manual-approval-rules',
          label: 'What must stay manual or require approval?',
          placeholder: 'Example: final quote approval, refunds, custom discounts, delivery promise, public replies',
          multiline: true,
        },
      ],
    },
    {
      id: 'website-social',
      title: 'Website & Social',
      summary: 'Decide whether the automation connects to a website, social media, or both.',
      icon: 'megaphone',
      questions: [
        {
          id: 'website-need',
          label: 'Does this project need a website too?',
          placeholder: 'Choose the best fit',
          options: [
            'Automation only',
            'Website + automation',
            'Website refresh + automation',
            'Landing page + automation',
            'Not sure yet',
          ],
          choiceMode: 'single',
        },
        {
          id: 'social-platforms',
          label: 'Which social platforms matter for this workflow?',
          placeholder: 'Choose platforms or type any other channel',
          options: [
            'Instagram',
            'Facebook',
            'TikTok',
            'X',
            'LinkedIn',
            'Google Business Profile',
            'WhatsApp Status',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'social-approval-flow',
          label: 'Should social content or customer proof need approval?',
          placeholder: 'Choose the approval style',
          options: [
            'Owner approves every post',
            'Weekly batch approval',
            'Only customer photos need approval',
            'Highbee can publish approved categories',
            'No social approval automation yet',
          ],
          choiceMode: 'single',
        },
        {
          id: 'proof-assets',
          label: 'What proof, photos, testimonials, or links can Highbee use?',
          placeholder: 'Paste links or describe what exists today',
          multiline: true,
        },
      ],
    },
    {
      id: 'proposal-scope',
      title: 'Proposal Scope',
      summary: 'Give Highbee the pricing and delivery signals needed for a clear proposal.',
      icon: 'calendar',
      questions: [
        {
          id: 'package-fit',
          label: 'Which service package feels closest?',
          placeholder: 'Choose a likely package',
          options: [
            'Automation Starter',
            'Operations Automation',
            'Website + Automation Bundle',
            'Managed Automation Retainer',
            'Automation Audit first',
            'Not sure yet',
          ],
          choiceMode: 'single',
        },
        {
          id: 'budget-range',
          label: 'What budget range should Highbee plan around?',
          placeholder: 'Choose one, even if it is only a rough signal',
          options: [
            '$300 - $700',
            '$800 - $2,000',
            '$1,500 - $3,500',
            '$750 - $2,000 per month',
            'Custom quote needed',
            'Not sure yet',
          ],
          choiceMode: 'single',
        },
        {
          id: 'launch-date',
          label: 'How fast does the business need the proposal or launch?',
          placeholder: 'Choose the target speed',
          options: [
            '48-hour proposal',
            'This week',
            '2-4 weeks',
            'This month',
            'Flexible',
          ],
          choiceMode: 'single',
          suggestedAnswer: '48-hour proposal',
        },
        {
          id: 'decision-makers',
          label: 'Who approves scope, pricing, access, and launch?',
          placeholder: 'Names, roles, decision process, and best contact channel',
          multiline: true,
        },
      ],
    },
  ],
  handoffTitle: 'Send these automation answers back to Highbee.',
  handoffDescription:
    'Highbee can turn these selected options into a clear automation scope, pricing recommendation, implementation plan, and QA checklist.',
  preparedFor: 'Highbee',
  downloadFileName: 'local-business-automation-discovery-handoff.md',
}

const everythingPrintableFollowupBrief: DiscoveryBrief = {
  slug: 'everything-printable-followup',
  title: 'Everything Printable Nigeria Online Store Setup',
  metadataTitle: 'Everything Printable Nigeria Online Store Setup',
  metadataDescription:
    'A Highbee follow-up discovery page for collecting launch-ready online print store details.',
  intro:
    'We have already reviewed your first answers. This page collects the remaining launch details for your online print store, product catalog, ordering flow, delivery rules, and social media plan. Use the suggested answers where they fit, edit anything you want, and paste Google Drive links for files, photos, price lists, and sample documents.',
  brandLabel: 'Highbee',
  brandSubtext: 'Online print store setup',
  benchmarkTitle: 'Keep the launch simple, clear, and workable',
  benchmarkDescription:
    'The goal is to make online ordering easy for customers and easy for your team to manage. We only need enough detail now to launch confidently, then the product catalog can grow later.',
  benchmarkIcon: 'printer',
  benchmarkItems: [
    'A focused launch catalog with the most important products first',
    'Clear fixed-price, configurable, and quote-based product paths',
    'Easy artwork upload instructions with paid design help where needed',
    'Payment, VAT, delivery, cancellation, and refund rules customers can understand',
    'Social media content that shows real products and teaches customers how to order',
  ],
  phaseCards: [
    {
      title: 'Confirm Details',
      description:
        'Use suggested answers, choose simple options, and paste Drive links for brand files, prices, photos, and product samples.',
    },
    {
      title: 'Shape The Store',
      description:
        'We will turn the answers into product categories, checkout rules, quote forms, uploads, delivery, and admin workflow.',
    },
    {
      title: 'Prepare Launch',
      description:
        'The final answers will guide the website build, WooCommerce setup, policies, and social media launch content.',
    },
  ],
  questionGroups: [
    {
      id: 'setup',
      title: 'Start Here',
      summary: 'Share the main folder and any quick notes before the details.',
      icon: 'file-text',
      questions: [
        {
          id: 'epn-main-drive-folder',
          label: 'Main Google Drive folder link',
          placeholder: 'Paste the folder link for logos, photos, price lists, and sample files',
          helper:
            'Please upload files to Google Drive first, then paste the folder link here. This is easier and safer than uploading everything inside this form.',
        },
        {
          id: 'epn-quick-notes',
          label: 'Any quick notes before we begin?',
          placeholder: 'Anything you want us to know before reviewing the answers',
          helper: 'Optional. You can leave this blank.',
          multiline: true,
        },
      ],
    },
    {
      id: 'brand-contact',
      title: 'Brand & Contact',
      summary: 'Confirm the public business details customers should see.',
      icon: 'shield',
      questions: [
        {
          id: 'epn-business-name',
          label: 'Business name',
          placeholder: 'Business name as it should appear on the website',
          suggestedAnswer: 'EVERYTHING Printable Nigeria',
        },
        {
          id: 'epn-public-address',
          label: 'Main location or address',
          placeholder: 'Office/shop address customers can visit or recognize',
          helper: 'If pickup is available, use the pickup address too.',
        },
        {
          id: 'epn-service-area',
          label: 'Service area',
          placeholder: 'Where you serve or deliver',
          suggestedAnswer: 'Nationwide delivery across Nigeria, with Lagos and Ota as key service areas.',
          multiline: true,
        },
        {
          id: 'epn-whatsapp-email',
          label: 'WhatsApp number and support email',
          placeholder: 'WhatsApp number, support email, and office hours if any',
          multiline: true,
        },
        {
          id: 'epn-social-links',
          label: 'Social media links',
          placeholder: 'Facebook, Instagram, TikTok, and X links or handles',
          multiline: true,
        },
        {
          id: 'epn-brand-assets',
          label: 'Logo, colors, and brand assets link',
          placeholder: 'Paste a Drive link for logo files, colors, brand guide, photos, or designs',
          helper: 'PNG, SVG, AI, PDF, sample designs, or photos are all useful.',
          multiline: true,
        },
        {
          id: 'epn-public-proof',
          label: 'Client names/logos we can show publicly',
          placeholder: 'List client names, logos, or testimonials we are allowed to use',
          suggestedAnswer: 'Covenant University Ota, The Covenant Nation, 6:33 Pizza, ACBTV',
          multiline: true,
        },
      ],
    },
    {
      id: 'launch-products',
      title: 'Launch Products',
      summary: 'Choose the first products for the online store launch.',
      icon: 'package',
      questions: [
        {
          id: 'epn-launch-product-checkboxes',
          label: 'Products to include or consider for launch',
          placeholder: 'Choose from the options or type any extra products',
          helper: 'Pick the products customers order often and products with clear prices.',
          options: [
            'Flyers',
            'Stickers',
            'Business cards',
            'Mugs',
            'Branded T-shirts',
            'Tote bags',
            'Banners',
            'Roll-up banners',
            'Paper bags',
            'Product packaging',
            'Journals',
            'Jotters',
            'Magazines/storybooks',
            'Other',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'epn-top-10-products',
          label: 'Which 10 products are most important for launch?',
          placeholder: 'List the most important launch products in order',
          suggestedAnswer:
            'Flyers, stickers, business cards, mugs, branded T-shirts, tote bags, banners, roll-up banners, paper bags, product packaging.',
          multiline: true,
        },
        {
          id: 'epn-fixed-price-products',
          label: 'Products that should have direct checkout prices',
          placeholder: 'Products customers can choose, upload artwork, add to cart, and pay for',
          suggestedAnswer:
            'Flyers, stickers, business cards, mugs, branded T-shirts, tote bags, banners, and roll-up banners.',
          multiline: true,
        },
        {
          id: 'epn-quote-products',
          label: 'Products that should be quote-based',
          placeholder: 'Products that need custom review before price is confirmed',
          suggestedAnswer:
            'Product packaging, paper bags, journals, jotters, magazines, storybooks, and large custom bulk jobs.',
          multiline: true,
        },
      ],
    },
    {
      id: 'product-samples',
      title: 'Product Samples',
      summary: 'Give us one or two sample products per category so we can design the catalog properly.',
      icon: 'printer',
      questions: [
        {
          id: 'epn-marketing-print-samples',
          label: 'Marketing Prints sample',
          placeholder:
            'Example: Flyers - minimum 50pcs, A5/A4, matte or gloss paper, single or double-sided, fixed price, upload required, 24 hours or 3 working days',
          helper: 'Good samples: flyers, business cards, stickers.',
          multiline: true,
        },
        {
          id: 'epn-large-format-samples',
          label: 'Large Format sample',
          placeholder:
            'Example: Roll-up banner - size, stand type, material, quantity, price, turnaround, artwork rule',
          helper: 'Good samples: banners and roll-up banners.',
          multiline: true,
        },
        {
          id: 'epn-merchandise-samples',
          label: 'Branded Merchandise sample',
          placeholder:
            'Example: Mug or T-shirt - color, size options, print area, quantity, price, turnaround',
          helper: 'Good samples: mugs, T-shirts, tote bags.',
          multiline: true,
        },
        {
          id: 'epn-packaging-samples',
          label: 'Packaging sample',
          placeholder:
            'Example: Paper bag or product packaging - size, material, handle type, finish, quantity, quote or fixed price',
          helper: 'Packaging can be quote-based if exact pricing depends on size/material.',
          multiline: true,
        },
        {
          id: 'epn-books-stationery-samples',
          label: 'Books & Stationery sample',
          placeholder:
            'Example: Journal or jotter - size, pages, cover type, binding, quantity, price or quote rule',
          helper: 'Good samples: journals, jotters, magazines, storybooks.',
          multiline: true,
        },
        {
          id: 'epn-sample-files-link',
          label: 'Product photos, price sheets, or sample documents link',
          placeholder: 'Paste Drive links for product photos, price tables, brochures, or sample files',
          helper:
            'If you already pasted one main folder link above, you can leave this blank or add category-specific links.',
          multiline: true,
        },
      ],
    },
    {
      id: 'pricing-payment',
      title: 'Pricing & Payment',
      summary: 'Confirm how prices, VAT, payment, cancellations, refunds, and design fees should work.',
      icon: 'credit-card',
      questions: [
        {
          id: 'epn-vat-display',
          label: 'Should prices show VAT included or VAT added at checkout?',
          placeholder: 'Choose one option or type a note',
          options: ['VAT added at checkout', 'VAT included in displayed prices', 'Not sure yet'],
          choiceMode: 'single',
          suggestedAnswer: 'VAT added at checkout',
        },
        {
          id: 'epn-vat-percentage',
          label: 'VAT percentage',
          placeholder: 'Example: 7.5%',
        },
        {
          id: 'epn-primary-payment',
          label: 'Primary payment method',
          placeholder: 'Choose one option or type a note',
          options: ['Paystack', 'Flutterwave', 'Bank transfer', 'Not sure yet'],
          choiceMode: 'single',
          suggestedAnswer: 'Paystack',
        },
        {
          id: 'epn-other-payment-methods',
          label: 'Other payment methods to support',
          placeholder: 'Choose options or type any extra payment method',
          options: ['Flutterwave', 'Bank transfer', 'Card payment', 'Manual invoice', 'Other'],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'epn-bank-transfer-rule',
          label: 'Should bank transfer appear at checkout?',
          placeholder: 'Yes, no, or backup only',
          suggestedAnswer: 'Use bank transfer as a backup option handled by customer care.',
          multiline: true,
        },
        {
          id: 'epn-payment-cancellation-refund',
          label: 'Payment, cancellation, and refund rules',
          placeholder: 'Confirm payment upfront, cancellation window, refund timeline, and any exception',
          suggestedAnswer:
            'Customers pay the full amount upfront. Cancellation is allowed within 20 minutes if production has not started. Approved refunds are processed within 5 working days.',
          multiline: true,
        },
        {
          id: 'epn-design-fees',
          label: 'Paid design-help fee or price note',
          placeholder: 'List design fees per product if known, or say quote design help for now',
          helper: 'Example: flyer design fee, banner design fee, packaging design quoted separately.',
          multiline: true,
        },
      ],
    },
    {
      id: 'artwork-design',
      title: 'Artwork & Design Help',
      summary: 'Confirm file formats, upload rules, proofing, and paid design assistance.',
      icon: 'file-text',
      questions: [
        {
          id: 'epn-accepted-file-types',
          label: 'Accepted file types',
          placeholder: 'List the file types customers can upload',
          suggestedAnswer: 'PDF, CorelDRAW, PNG, JPEG',
        },
        {
          id: 'epn-preferred-file-type',
          label: 'Preferred file type',
          placeholder: 'Best file type for printing',
          suggestedAnswer: 'PDF',
        },
        {
          id: 'epn-upload-timing',
          label: 'When should customers upload artwork?',
          placeholder: 'Before payment, after payment, or either',
          options: ['Before payment', 'After payment', 'Either', 'Not sure yet'],
          choiceMode: 'single',
          suggestedAnswer: 'Before payment',
        },
        {
          id: 'epn-proof-rule',
          label: 'Should customers receive proof before printing?',
          placeholder: 'Choose one option or type a note',
          options: [
            'Yes, for all orders',
            'Only for design-help orders',
            'Only when artwork needs correction',
            'Not sure yet',
          ],
          choiceMode: 'single',
        },
        {
          id: 'epn-bad-artwork-rule',
          label: 'What happens if artwork is poor quality?',
          placeholder: 'How should the team respond before production starts?',
          suggestedAnswer:
            'Customer care contacts the customer on WhatsApp or email before production starts.',
          multiline: true,
        },
        {
          id: 'epn-paid-design-products',
          label: 'Products where paid design help should be available',
          placeholder: 'Choose products or type extra products',
          options: [
            'Flyers',
            'Business cards',
            'Stickers',
            'Banners',
            'Roll-up banners',
            'T-shirts',
            'Mugs',
            'Tote bags',
            'Paper bags',
            'Product packaging',
          ],
          choiceMode: 'multiple',
          multiline: true,
        },
        {
          id: 'epn-design-revisions-production',
          label: 'Design revisions and production start rule',
          placeholder: 'How many revisions are included, and when should production start?',
          suggestedAnswer:
            'Paid design help includes 1-2 revisions. Production starts after payment and final artwork/design approval.',
          multiline: true,
        },
      ],
    },
    {
      id: 'delivery-orders',
      title: 'Delivery & Orders',
      summary: 'Confirm nationwide delivery, pickup, delivery fees, status updates, and order ownership.',
      icon: 'truck',
      questions: [
        {
          id: 'epn-delivery-coverage',
          label: 'Delivery coverage',
          placeholder: 'Where do you deliver?',
          suggestedAnswer: 'Nationwide delivery across Nigeria.',
        },
        {
          id: 'epn-pickup-rule',
          label: 'Is pickup available?',
          placeholder: 'Choose one option or type a note',
          options: ['Yes', 'No', 'Not sure yet'],
          choiceMode: 'single',
        },
        {
          id: 'epn-pickup-address',
          label: 'Pickup address, if available',
          placeholder: 'Address customers can use for pickup',
        },
        {
          id: 'epn-delivery-fee-method',
          label: 'How should delivery fees be handled?',
          placeholder: 'Choose options or type a note',
          options: [
            'Fixed by state/zone',
            'Calculated after order',
            'Quote-based for bulky items',
            'Not sure yet',
          ],
          choiceMode: 'multiple',
          suggestedAnswer: 'Fixed by state/zone\nQuote-based for bulky items',
          multiline: true,
        },
        {
          id: 'epn-special-delivery-products',
          label: 'Products that need special delivery handling',
          placeholder: 'Example: banners, roll-up banners, packaging, bulk orders',
          multiline: true,
        },
        {
          id: 'epn-order-status-flow',
          label: 'Order status flow',
          placeholder: 'List the customer-facing order statuses',
          suggestedAnswer:
            'Order Received -> Artwork Review -> Design/Prepress -> Printing -> Out for Delivery/Ready for Pickup -> Completed',
          multiline: true,
        },
        {
          id: 'epn-order-alerts-owner',
          label: 'Who receives alerts and updates order status?',
          placeholder: 'Names or roles for order alerts, quote requests, and status updates',
          suggestedAnswer:
            'Customer care manager and owner receive order alerts. Customer care manager or admin manager updates order status.',
          multiline: true,
        },
      ],
    },
    {
      id: 'social-approval',
      title: 'Social Media & Approval',
      summary: 'Collect the launch content direction and approval workflow.',
      icon: 'megaphone',
      questions: [
        {
          id: 'epn-social-priority-platforms',
          label: 'Platforms to prioritize',
          placeholder: 'Choose platforms or type a note',
          options: ['Instagram', 'Facebook', 'TikTok', 'X'],
          choiceMode: 'multiple',
          suggestedAnswer: 'Instagram\nFacebook\nTikTok\nX',
          multiline: true,
        },
        {
          id: 'epn-posting-frequency',
          label: 'Posting frequency',
          placeholder: 'Choose one option or type a note',
          options: ['Weekly', 'More posts during launch', 'Not sure yet'],
          choiceMode: 'single',
          suggestedAnswer: 'Weekly, with more posts during launch.',
        },
        {
          id: 'epn-content-mix',
          label: 'Main content type',
          placeholder: 'What should the brand post?',
          suggestedAnswer:
            'Product showcase, print tips, how to order, customer work, behind the scenes, and launch offers if approved.',
          multiline: true,
        },
        {
          id: 'epn-social-assets-link',
          label: 'Product photos/videos Drive link',
          placeholder: 'Paste Drive links for photos, videos, reels, customer work, or behind-the-scenes clips',
          multiline: true,
        },
        {
          id: 'epn-social-approver',
          label: 'Who approves social media posts before publishing?',
          placeholder: 'Name and role of the approver',
        },
        {
          id: 'epn-private-jobs',
          label: 'Are there customers or jobs we should not post publicly?',
          placeholder: 'List any private customers, sensitive jobs, or approval restrictions',
          multiline: true,
        },
        {
          id: 'epn-launch-offers',
          label: 'Do you want launch offers or bundles?',
          placeholder: 'Choose one option or describe the offer',
          options: ['Yes', 'No', 'Not sure yet'],
          choiceMode: 'single',
        },
      ],
    },
  ],
  handoffTitle: 'Export these setup answers when ready.',
  handoffDescription:
    'Once these details are exported, we can use them to prepare the website structure, product catalog, ordering flow, WooCommerce setup, policies, and social media launch plan.',
  preparedFor: 'Everything Printable Nigeria',
  downloadFileName: 'everything-printable-online-store-setup-handoff.md',
}

export const discoveryBriefs = {
  [printServicesBrief.slug]: printServicesBrief,
  [localBusinessBrief.slug]: localBusinessBrief,
  [localBusinessAutomationBrief.slug]: localBusinessAutomationBrief,
  [everythingPrintableFollowupBrief.slug]: everythingPrintableFollowupBrief,
} satisfies Record<string, DiscoveryBrief>

export function getDiscoveryBrief(slug: string) {
  return discoveryBriefs[slug]
}

export function getDiscoveryBriefSlugs() {
  return Object.keys(discoveryBriefs)
}
