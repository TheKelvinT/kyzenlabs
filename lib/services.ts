import type { DrawingName } from '@/components/drawing'

type Service = { name: string; outcome: string; text: string }

export type ServiceGroup = {
  id: string
  name: string
  /** Leads everywhere: what changes for the customer. */
  outcome: string
  /** The problem people recognise, top of the Services page. */
  pain: string
  /** The result they'd rather have. */
  want: string
  drawing: DrawingName
  alt: string
  services: Service[]
  questions: { q: string; a: string }[]
  more?: { href: string; label: string }
}

/** The four groups and their service names come from the brand guide. Keep the names and the order. */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'web',
    name: 'Websites and brand',
    outcome: 'More of the right people find you and get in touch.',
    pain: 'People look, but few get in touch.',
    want: 'Get more enquiries',
    drawing: 'floor-found',
    alt: 'A shopfront whose window is a website, with a map pin beside it',
    services: [
      {
        name: 'Landing pages',
        outcome: 'Turn an advert into enquiries',
        text: 'One page for one offer, with one clear next step, so the people you paid to reach know what to do.',
      },
      {
        name: 'Branding',
        outcome: 'Look as good as the work you do',
        text: 'Logo, colours and templates, so your quote, your shopfront and your website look like the same company.',
      },
      {
        name: 'UI and UX design',
        outcome: 'Customers who never have to ask how it works',
        text: "We draw the screens and try them out with you before they're built, so the confusing parts get fixed early.",
      },
      {
        name: 'SEO and GEO',
        outcome: 'Be there when people go looking',
        text: 'Pages that answer what your customers search for, on Google and in AI assistants like ChatGPT.',
      },
    ],
    questions: [
      {
        q: 'Do we need a full website or just one page?',
        a: "If you're promoting one thing, one page is usually enough and quicker to launch. If people compare you with others before they call, a full website gives them the reasons to choose you.",
      },
      {
        q: 'Can you get us to the top of Google?',
        a: "Nobody can honestly promise that. We can make your pages fast, clear and about what people really search for, then show you how they're doing.",
      },
      {
        q: 'Do we need a new logo first?',
        a: 'Only if the one you have is holding you back. Often the logo is fine and the problem is that it looks different everywhere.',
      },
    ],
  },
  {
    id: 'orders',
    name: 'Orders and bookings',
    outcome: "Take orders and bookings while you're closed.",
    pain: 'Orders get lost in the chat.',
    want: 'Catch every order',
    drawing: 'floor-serve',
    alt: 'A counter, a booking calendar and a phone taking orders by chat',
    services: [
      {
        name: 'Online stores',
        outcome: 'Sell at any hour without overselling',
        text: "A shop connected to your stock, so you don't sell what you haven't got.",
      },
      {
        name: 'Booking and payments',
        outcome: 'Fill a slot without the back and forth',
        text: 'Customers pick a time and pay the deposit, and it appears in your calendar.',
      },
      {
        name: 'WhatsApp and Telegram',
        outcome: 'Reply in seconds, even on a busy day',
        text: 'Answers, order updates and reminders in the apps people already use, with a person one tap away.',
      },
      {
        name: 'Mobile apps',
        outcome: 'Give your regulars a reason to come back',
        text: 'iPhone and Android apps for customers who order often, or for staff who work on the move.',
      },
    ],
    questions: [
      {
        q: 'Should we use Shopify or build our own store?',
        a: "It depends on how you sell. Shopify is usually the better choice if you sell standard products and want to open soon. A custom store makes sense when your pricing, stock or delivery doesn't fit Shopify, or when the store has to work closely with your other systems. We do both, and if the simpler one will do the job, that's what we'll recommend.",
      },
      {
        q: 'We already sell on Shopee, Lazada or Instagram. Do we need our own store?',
        a: 'Not always. Those bring you new shoppers, but you play by their rules and fees. Your own store starts to pay off when customers come back and ask for you by name. Many businesses keep both.',
      },
      {
        q: 'Do we need a mobile app?',
        a: 'Often not at the start. A good mobile website does most of the same jobs for less. An app is worth it when people will use it every week, or need it without internet.',
      },
    ],
  },
  {
    id: 'systems',
    name: 'Business systems',
    outcome: "Know what's going on without asking around.",
    pain: 'Everyone has a different number.',
    want: 'See one set of numbers',
    drawing: 'floor-run',
    alt: 'Stock shelves, desks and a dashboard showing every branch',
    services: [
      {
        name: 'ERP systems',
        outcome: 'One answer when you ask how the business is doing',
        text: 'Stock, purchasing, sales, staff and finance in one place, added one part at a time.',
      },
      {
        name: 'Admin tools',
        outcome: 'Stop chasing people for approvals',
        text: 'One control panel where your team updates, approves and looks things up, with a record of who did what.',
      },
      {
        name: 'Custom software',
        outcome: 'Keep your way of working, lose the workarounds',
        text: 'For the part of your business that no ready-made product handles well.',
      },
    ],
    questions: [
      {
        q: 'Should we buy ready-made software or build our own?',
        a: "Buy if your process is the same as everyone else's. Build when the way you work is what sets you apart, or when you pay for several tools that don't talk to each other. Sometimes the answer is a mix of both.",
      },
      {
        q: 'Will work stop while we switch over?',
        a: 'No. We start with one team and keep the old way running beside the new one. When that team trusts the numbers, everyone else moves over.',
      },
      {
        q: 'Can we keep our accounting software?',
        a: 'Usually, yes. If it allows connections, we pass your sales and bills into it instead of replacing it.',
      },
    ],
    more: { href: '/business-systems', label: 'More about business systems' },
  },
  {
    id: 'ai',
    name: 'AI automation',
    outcome: "Get your team's hours back.",
    pain: 'Evenings go on typing and chasing.',
    want: 'Get your hours back',
    drawing: 'floor-auto',
    alt: 'A machine reading invoices while a person checks the result',
    services: [
      {
        name: 'AI workflows',
        outcome: 'Walk in to work that is already sorted',
        text: "Software that reads, sorts, drafts and files, then asks a person when it isn't sure.",
      },
      {
        name: 'Document reading',
        outcome: 'Never retype an invoice again',
        text: 'Invoices, forms and receipts turned into clean records, ready for someone to check.',
      },
      {
        name: 'Reports and reminders',
        outcome: 'Get the report without making the report',
        text: 'Weekly numbers put together for you, and follow-ups sent on time.',
      },
    ],
    questions: [
      {
        q: 'What if the AI gets something wrong?',
        a: "Sometimes it will. So it flags anything it isn't sure about, and a person checks what matters before it goes out.",
      },
      {
        q: 'Will it replace our staff?',
        a: "That isn't what it's for. It takes over the copying, sorting and chasing, so your people have time for customers and decisions.",
      },
      {
        q: 'What happens to our data?',
        a: 'We agree on that before we build: what the AI can see, where it is processed and what is kept.',
      },
    ],
  },
]

/** The six cards on the home pages. `scene` is the country drawing that the page isn't already using at the top. */
export const SERVICE_CARDS: { drawing: DrawingName | 'scene'; title: string; text: string; href: string }[] = [
  {
    drawing: 'floor-found',
    title: 'Get more enquiries',
    text: 'Websites and landing pages that show up on Google and give people a reason to call.',
    href: '/services#web',
  },
  {
    drawing: 'floor-design',
    title: 'Look like the obvious choice',
    text: 'Branding and design that make you look as good as the work you do.',
    href: '/services#web',
  },
  {
    drawing: 'floor-serve',
    title: 'Sell while you sleep',
    text: 'Online stores, bookings, payments and chat replies that work after closing time.',
    href: '/services#orders',
  },
  {
    drawing: 'floor-run',
    title: 'See one set of numbers',
    text: 'ERP and admin tools, so every team works from the same figures.',
    href: '/business-systems',
  },
  {
    drawing: 'scene',
    title: 'Run it your way',
    text: 'Custom software and mobile apps, for the jobs no ready-made product handles well.',
    href: '/services#systems',
  },
  {
    drawing: 'floor-auto',
    title: 'Get your hours back',
    text: 'AI that reads, sorts and files the paperwork while your team checks the result.',
    href: '/services#ai',
  },
]
