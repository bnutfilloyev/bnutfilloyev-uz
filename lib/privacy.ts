import { EMAIL } from './site'

export const privacy = {
  description: 'What bnutfilloyev.uz does with your data: the contact form, visit statistics and how to have a message deleted.',
  lead: ['bnutfilloyev.uz is the personal site of Bekhruz Nutfilloev. It has no accounts, no advertising and no database of visitors.'],
  sections: [
    { h: 'Contact form', p: 'When you send a message, your name, email address, subject and text are delivered to my inbox by Resend, an email service. The site itself does not store them. I use them only to answer you.' },
    { h: 'Visit statistics', p: 'Vercel Analytics counts page views without cookies: which page was opened, from which site, and the country, browser and type of device. I cannot see who you are.' },
    { h: 'Hosting', p: 'The site runs on Vercel. Like any web host, it processes technical request data such as IP addresses to deliver pages and stop abuse.' },
    { h: 'Your messages', p: `If you want me to delete a message you sent, write to ${EMAIL} and I will.` },
  ],
}
