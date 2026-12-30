import { EMAIL } from './site'

export const privacy = {
  description: 'What bnutfilloyev.uz does with your data: visit statistics, hosting and what happens when you write to me.',
  lead: ['bnutfilloyev.uz is the personal site of Bekhruz Nutfilloev. It has no accounts, no advertising and no database of visitors.'],
  sections: [
    { h: 'Visit statistics', p: 'Vercel Analytics counts page views without cookies: which page was opened, from which site, and the country, browser and type of device. I cannot see who you are.' },
    { h: 'Hosting', p: 'The site runs on Vercel. Like any web host, it processes technical request data such as IP addresses to deliver pages and stop abuse.' },
    { h: 'Your messages', p: `The site has no contact form, so it never sees your messages. If you write to me on Telegram, by email or on social media, that service handles the message under its own rules. If you want me to delete something you sent, write to ${EMAIL} and I will.` },
  ],
}
