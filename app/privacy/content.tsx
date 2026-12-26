import { COMPANY, EMAIL } from '@/lib/site'

/**
 * Describes what the site really does. Update both languages, and the date, when any of these change:
 * form fields (lib/quote.ts), where requests go (functions/telegram.ts), cookies or browser storage (lib/theme.ts), hosting or analytics.
 */
type Notice = { id: string; lang?: string; title: string; updated: string; items: { topic: string; text: React.ReactNode[] }[] }

const email = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>

export const english: Notice = {
  id: 'english',
  title: 'English',
  updated: 'Last updated 27 December 2026',
  items: [
    {
      topic: 'Who we are',
      text: [`Kyzen Labs is run by ${COMPANY}, a company registered in Malaysia. "We" means ${COMPANY} and "you" means anyone who visits this website or sends us a request.`],
    },
    {
      topic: 'What you give us',
      text: [
        'When you get in touch, we receive your name, the email address or phone number you give us, what you need and your message. We also receive the budget shown on the slider.',
        'If you message us on WhatsApp, we receive your number, your profile name and what you write. WhatsApp handles those messages under its own privacy policy.',
        'When you book a call, we receive your name, phone number, the time that suits you and anything you add about the project.',
        "Fields marked * are required, because we can't reply properly without them. We also need either an email address or a phone number. The rest are up to you.",
        "Please don't send passwords, identity card numbers, health details or other sensitive information in the form.",
      ],
    },
    {
      topic: 'What we pick up automatically',
      text: [
        'Our hosting provider works out your country from your IP address. We use it to show the right currency. It is included with your message, along with the page you sent it from.',
        'When you send the form, we hold your IP address in memory for a short time to stop repeated or automated requests. It is not included with your request.',
      ],
    },
    {
      topic: 'What we use it for',
      text: [
        'We use your details to reply to you, prepare a scope and price, and protect the form from misuse. We don\'t sell them or use them for advertising.',
      ],
    },
    {
      topic: 'Who else handles it',
      text: [
        'Telegram delivers your request to us as a message and keeps a copy on its servers. Cloudflare hosts this website and keeps technical logs, which can include IP addresses.',
        'Both companies may handle data outside Malaysia and Singapore. We may also share details when the law requires it.',
      ],
    },
    {
      topic: 'How long we keep it',
      text: [
        "This website doesn't keep its own database of requests. We keep the message we receive for as long as we need it to reply to you, do the work or meet a legal duty, then delete it.",
      ],
    },
    {
      topic: 'Cookies and visitor statistics',
      text: [
        "We don't set any cookies or use advertising trackers. If you switch between light and dark mode, your browser remembers that choice on your own device.",
        "We count visits with Umami, which we run ourselves on a rented server that may be outside Malaysia and Singapore. It records the pages you open, the site you came from, your approximate location, your browser, device and language, and whether you sent a form or clicked our WhatsApp or email link. It doesn't record what you type or store your IP address.",
      ],
    },
    {
      topic: 'Your choices',
      text: [
        "You can ask to see the details we hold about you, correct them, limit how we use them, or have them deleted. You can also withdraw your consent at any time, though we may then be unable to continue with your request.",
        "If you're unhappy with how we handle it, you can complain to the Personal Data Protection Department in Malaysia or the Personal Data Protection Commission in Singapore.",
      ],
    },
    {
      topic: 'Children',
      text: ["This website is for businesses. We don't knowingly collect details from anyone under 18."],
    },
    {
      topic: 'Contact us about privacy',
      text: [
        <>Email {email} and put "Privacy" in the subject. It goes to the person responsible for personal data at Kyzen Labs.</>,
      ],
    },
    {
      topic: 'Changes',
      text: ['If we change how we handle your details, we will update this page and the date at the top.'],
    },
  ],
}

export const malay: Notice = {
  id: 'bahasa-melayu',
  lang: 'ms',
  title: 'Bahasa Melayu',
  updated: 'Dikemas kini pada 27 Disember 2026',
  items: [
    {
      topic: 'Siapa kami',
      text: [`Kyzen Labs dikendalikan oleh ${COMPANY}, sebuah syarikat yang didaftarkan di Malaysia. "Kami" bermaksud ${COMPANY} dan "anda" bermaksud sesiapa yang melawat laman web ini atau menghantar permintaan kepada kami.`],
    },
    {
      topic: 'Maklumat yang anda berikan',
      text: [
        'Apabila anda menghubungi kami melalui borang, kami menerima nama, alamat e-mel atau nombor telefon yang anda berikan, keperluan anda dan mesej anda. Kami juga menerima bajet yang dipaparkan pada gelangsar.',
        'Jika anda menghantar mesej kepada kami melalui WhatsApp, kami menerima nombor anda, nama profil anda dan kandungan mesej anda. WhatsApp mengendalikan mesej tersebut mengikut dasar privasinya sendiri.',
        'Apabila anda menempah panggilan, kami menerima nama, nombor telefon, masa yang sesuai untuk anda dan apa-apa maklumat projek yang anda tambah.',
        'Ruangan bertanda * wajib diisi kerana kami tidak dapat membalas dengan baik tanpanya. Kami juga memerlukan alamat e-mel atau nombor telefon. Ruangan lain adalah pilihan anda.',
        'Sila jangan hantar kata laluan, nombor kad pengenalan, maklumat kesihatan atau maklumat sensitif lain melalui borang ini.',
      ],
    },
    {
      topic: 'Maklumat yang diterima secara automatik',
      text: [
        'Penyedia pengehosan kami mengenal pasti negara anda daripada alamat IP anda. Kami menggunakannya untuk memaparkan mata wang yang betul. Maklumat negara ini disertakan dengan mesej anda, bersama halaman tempat anda menghantarnya.',
        'Apabila anda menghantar borang, kami menyimpan alamat IP anda dalam memori untuk tempoh yang singkat bagi menghalang permintaan berulang atau automatik. Alamat IP tidak disertakan dengan permintaan anda.',
      ],
    },
    {
      topic: 'Tujuan penggunaan',
      text: [
        'Kami menggunakan maklumat anda untuk membalas anda, menyediakan skop kerja dan harga, serta melindungi borang daripada penyalahgunaan. Kami tidak menjualnya atau menggunakannya untuk pengiklanan.',
      ],
    },
    {
      topic: 'Pihak lain yang mengendalikannya',
      text: [
        'Telegram menghantar permintaan anda kepada kami sebagai mesej dan menyimpan salinan di pelayannya. Cloudflare mengehos laman web ini dan menyimpan log teknikal yang mungkin mengandungi alamat IP.',
        'Kedua-dua syarikat ini mungkin mengendalikan data di luar Malaysia dan Singapura. Kami juga mungkin berkongsi maklumat apabila dikehendaki oleh undang-undang.',
      ],
    },
    {
      topic: 'Tempoh simpanan',
      text: [
        'Laman web ini tidak menyimpan pangkalan data permintaannya sendiri. Kami menyimpan mesej yang diterima selama mana ia diperlukan untuk membalas anda, menjalankan kerja atau memenuhi kewajipan undang-undang, kemudian memadamkannya.',
      ],
    },
    {
      topic: 'Kuki dan statistik pelawat',
      text: [
        'Kami tidak menetapkan sebarang kuki atau menggunakan penjejak pengiklanan. Jika anda menukar antara mod cerah dan mod gelap, pelayar anda mengingati pilihan itu pada peranti anda sendiri.',
        'Kami mengira lawatan menggunakan Umami, yang kami kendalikan sendiri pada pelayan sewa yang mungkin berada di luar Malaysia dan Singapura. Umami merekodkan halaman yang anda buka, laman yang membawa anda ke sini, lokasi anggaran, pelayar, peranti dan bahasa anda, serta sama ada anda menghantar borang atau mengklik pautan WhatsApp atau e-mel kami. Umami tidak merekodkan apa yang anda taip atau menyimpan alamat IP anda.',
      ],
    },
    {
      topic: 'Pilihan anda',
      text: [
        'Anda boleh meminta untuk melihat maklumat anda yang kami simpan, membetulkannya, mengehadkan penggunaannya atau memadamkannya. Anda juga boleh menarik balik persetujuan pada bila-bila masa, tetapi kami mungkin tidak dapat meneruskan permintaan anda.',
        'Jika anda tidak berpuas hati dengan cara kami mengendalikannya, anda boleh membuat aduan kepada Jabatan Perlindungan Data Peribadi di Malaysia atau Personal Data Protection Commission di Singapura.',
      ],
    },
    {
      topic: 'Kanak-kanak',
      text: ['Laman web ini adalah untuk perniagaan. Kami tidak mengumpul maklumat daripada sesiapa yang berumur di bawah 18 tahun dengan sengaja.'],
    },
    {
      topic: 'Hubungi kami tentang privasi',
      text: [
        <>E-mel {email} dan tulis "Privacy" pada subjek. Mesej anda akan sampai kepada orang yang bertanggungjawab terhadap data peribadi di Kyzen Labs.</>,
      ],
    },
    {
      topic: 'Perubahan',
      text: ['Jika cara kami mengendalikan maklumat anda berubah, kami akan mengemas kini halaman ini dan tarikh di atas.'],
    },
  ],
}
