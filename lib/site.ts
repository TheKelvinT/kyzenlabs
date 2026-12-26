export const SITE_URL = 'https://www.kyzenlabs.com'

/** The registered company behind the Kyzen Labs name. */
export const COMPANY = 'Kyzen Bina Sdn Bhd'

/** Public contact address, shown across the site and in the privacy policy. */
export const EMAIL = 'kelvin@kyzenlabs.com'

/** Country code first, digits only. The message is typed in for the visitor, who can change it before sending. */
const WHATSAPP = '60169139570'
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi Kyzen Labs, I have a question about ')}`

/** Our own Umami. `data-domains` keeps previews and local runs out of the numbers. */
export const ANALYTICS = {
  src: 'https://umami.kyzenlabs.com/script.js',
  'data-website-id': '018cbac4-9eb5-4566-8c23-076ba38e9a67',
  'data-domains': 'www.kyzenlabs.com',
}
