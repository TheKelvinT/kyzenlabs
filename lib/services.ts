import type { DrawingName } from '@/components/drawing'

export type Question = { q: string; a: string }

export type Service = {
  slug: string
  name: string
  /** One short line for the cards: what it does for the customer. */
  line: string
  /** Opens the service's own page. Starts with the problem. */
  intro: string
  drawing: DrawingName
  alt: string
  includes: string[]
  questions: Question[]
}

export const SERVICES: Service[] = [
  {
    slug: 'websites',
    name: 'Websites',
    line: 'Get found on Google and turn visits into enquiries.',
    intro:
      "People decide quickly whether to stay. We build fast, clear pages that show what you do, why you're worth choosing and how to reach you.",
    drawing: 'floor-found',
    alt: 'A shopfront whose window is a website, with a map pin beside it',
    includes: [
      'A landing page for one campaign, or a full website',
      'Words and layout planned around one clear next step',
      'SEO and GEO, so Google and AI assistants can find you',
      'Fast pages that work properly on phones',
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
        q: 'Can we update it ourselves?',
        a: 'Yes. We set up simple editing for the parts that change and show your team how to use it.',
      },
    ],
  },
  {
    slug: 'branding-and-design',
    name: 'Branding and design',
    line: 'Look as good as the work you do.',
    intro:
      'When your quote, your shopfront and your website look like three different companies, people hesitate. We give you one look, and screens that are easy to use.',
    drawing: 'floor-design',
    alt: 'A design room with a brand board on the wall and page layouts on the table',
    includes: [
      'Logo, colours and type',
      'Templates for quotes, invoices and posts',
      "App and website screens, tried out before they're built",
      'A short guide that keeps everyone consistent',
    ],
    questions: [
      {
        q: 'Do we need a new logo?',
        a: 'Only if the one you have is holding you back. Often the logo is fine and the problem is that it looks different everywhere.',
      },
      {
        q: 'Can you work with our existing brand?',
        a: 'Yes. We tidy up and build on what people already recognise.',
      },
      {
        q: 'Do we see the design before you build it?',
        a: 'Always. You try the screens before anyone writes code, while changes are still cheap.',
      },
    ],
  },
  {
    slug: 'online-stores',
    name: 'Online stores',
    line: 'Take orders at any hour, without overselling.',
    intro:
      "Your shop closes at night, but your customers don't stop buying. We connect your store to your stock, payments and delivery, so an order placed at midnight is ready to pack in the morning.",
    drawing: 'floor-serve',
    alt: 'A counter, a booking calendar and a phone taking orders by chat',
    includes: [
      'Shopify or a custom store, whichever fits',
      'Stock that updates with every order',
      'Cards, e-wallets and local bank payments',
      'Delivery, order updates and returns',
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
        q: 'Can you move our existing store?',
        a: 'Yes. We move your products, customers and past orders, check them with you, then switch over.',
      },
    ],
  },
  {
    slug: 'bookings-and-payments',
    name: 'Bookings and payments',
    line: 'Fill your calendar without answering the phone.',
    intro:
      'Every booking by message costs you a few replies. Customers pick a free slot, pay the deposit and get a reminder, and it all lands in your calendar.',
    drawing: 'floor-booking',
    alt: 'A wall calendar with a slot being confirmed, and a card paying at the counter',
    includes: [
      'Live availability, so nobody is double booked',
      'Deposits or full payment online',
      'Reminders by WhatsApp, email or SMS',
      'Changes and cancellations that follow your rules',
    ],
    questions: [
      {
        q: 'Will it work with the calendar we use now?',
        a: 'Usually, yes. We connect to Google Calendar, Outlook or your own system wherever it allows connections.',
      },
      { q: 'Can we take a deposit?', a: 'Yes. You decide how much, and what happens when someone cancels.' },
      {
        q: "What about people who don't turn up?",
        a: "We can't stop every one, but a deposit and a reminder give people two good reasons to come.",
      },
    ],
  },
  {
    slug: 'whatsapp-and-telegram',
    name: 'WhatsApp and Telegram',
    line: 'Reply in seconds, even on a busy day.',
    intro:
      'Your customers already message you. We answer the common questions, take orders and send updates in the same chat, then pass anything tricky to a person.',
    drawing: 'floor-chat',
    alt: 'A phone taller than the people around it, filling with chat messages',
    includes: [
      'Instant answers to common questions',
      'Orders and bookings taken in the chat',
      'Updates and reminders sent for you',
      'A person one tap away',
    ],
    questions: [
      {
        q: 'Will it sound like a robot?',
        a: 'We write the replies with you, in your own tone. When a question needs a person, it says so and hands over.',
      },
      {
        q: 'Can we keep our number?',
        a: 'Often, yes. It depends on how the number is set up today, so we check that first.',
      },
      {
        q: 'Do messages cost extra?',
        a: 'WhatsApp charges businesses for some kinds of message. We work out the likely cost with you before you commit.',
      },
    ],
  },
  {
    slug: 'erp-and-admin-tools',
    name: 'ERP and admin tools',
    line: 'Stock, sales and staff in one place, on one set of numbers.',
    intro:
      'If two people give you two different stock figures, the spreadsheet has stopped working. We bring your teams onto one system, one part at a time.',
    drawing: 'floor-run',
    alt: 'Stock shelves, desks and a dashboard showing every branch',
    includes: [
      'Stock, purchasing, sales, staff and finance',
      'Approvals, with a record of who did what',
      "Dashboards with today's numbers",
      'Links to your accounting software',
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
  },
  {
    slug: 'custom-software',
    name: 'Custom software',
    line: 'Built around the way you work, on desktop and mobile.',
    intro:
      "Some jobs don't fit any ready-made product. We map how the work really gets done, then build the tool for it and leave out what you won't use.",
    drawing: 'scene-singapore',
    alt: "A depot, delivery vans and a customer site in front of a screen showing each team's jobs for the day",
    includes: [
      'Web systems, mobile apps and internal tools',
      'Screens you can try before we build',
      'Something working to use at every stage',
      'The code, data and accounts in your name',
    ],
    questions: [
      {
        q: 'How do you price it?',
        a: 'We agree the scope first, then give you a fixed price for the first stage in writing.',
      },
      {
        q: 'Do we need a mobile app?',
        a: 'Often not at the start. A good mobile website does most of the same jobs for less. An app is worth it when people will use it every week, or need it without internet.',
      },
      {
        q: 'What if we want another team to take over later?',
        a: 'You can. The code and accounts are yours, and we hand over the notes another team would need.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    name: 'AI automation',
    line: 'Hand over the typing, sorting and chasing.',
    intro:
      'Somebody on your team retypes invoices, sorts emails or chases replies every day. Software can do that first pass while your people check the result.',
    drawing: 'floor-auto',
    alt: 'A machine reading invoices while a person checks the result',
    includes: [
      'Invoices, forms and receipts read for you',
      'Emails and requests sorted and drafted',
      'Weekly reports and reminders sent on time',
      'A person checks anything uncertain',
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

/** The six on the home pages. All eight are on the Services page. */
export const HOME_SERVICES = SERVICES.filter(
  ({ slug }) => slug !== 'bookings-and-payments' && slug !== 'whatsapp-and-telegram',
)

/** Local rules change: check the invoicing answers with LHDN and IRAS before each update. */
export const LOCAL_QUESTIONS: Question[] = [
  {
    q: 'Which ways to pay can our customers use?',
    a: 'Cards and e-wallets almost anywhere, plus local ones such as FPX and DuitNow QR in Malaysia or PayNow in Singapore, through the payment provider that suits you.',
  },
  {
    q: 'Can you connect us to e-Invoice in Malaysia?',
    a: 'Yes. If your yearly sales are RM3 million or more, LHDN requires e-invoices through MyInvois. We can connect your system so nobody types an invoice twice.',
  },
  {
    q: 'What about InvoiceNow in Singapore?',
    a: 'IRAS is extending InvoiceNow to all GST-registered businesses by April 2031. We plan your invoicing so it is ready when your date arrives.',
  },
]

/** Questions about working with us, for the home pages and the top of the FAQ. */
export const GENERAL_QUESTIONS: Question[] = [
  {
    q: 'How much will it cost?',
    a: 'It depends on the job, so we price it after we understand it. You get a written scope with a fixed price for the first stage before any work starts.',
  },
  {
    q: 'How long does it take?',
    a: 'A landing page is a matter of weeks and an ERP is a matter of months. We split bigger projects into stages so you have something useful early on.',
  },
  {
    q: 'Do you work with companies outside Malaysia?',
    a: 'Yes. Calls and reviews happen online, at a time that suits both of us, and we can quote in US dollars, Singapore dollars or ringgit.',
  },
  {
    q: 'Can you work with the tools we already use?',
    a: 'Yes, wherever those tools allow it. We check what can be connected before we suggest replacing anything.',
  },
  {
    q: 'Who owns the code and the data?',
    a: "You do. The code, hosting and data sit in accounts under your company's name, so you're free to move on whenever you like.",
  },
  {
    q: "What if we don't know what we need yet?",
    a: "That's a good time to talk. Tell us what is slow or annoying today and we'll work out the rest together.",
  },
]
